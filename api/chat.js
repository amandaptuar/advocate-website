import { ADVOCATE_SYSTEM_PROMPT } from '../src/data/chamberPrompt.js'

const MAX_BODY_BYTES = 16 * 1024
const MAX_MESSAGE_CHARS = 500
const MAX_HISTORY_ITEMS = 10
const RATE_WINDOW_MS = 60 * 1000
const RATE_MAX_REQUESTS = 20
const UPSTREAM_TIMEOUT_MS = 12000

const rateBuckets = new Map()

function getClientIp(req) {
  const fwd = req.headers['x-forwarded-for']
  if (typeof fwd === 'string' && fwd.length > 0) {
    return fwd.split(',')[0].trim()
  }
  return req.socket?.remoteAddress || 'unknown'
}

function isRateLimited(ip) {
  const now = Date.now()
  const entry = rateBuckets.get(ip)
  if (!entry || now - entry.windowStart > RATE_WINDOW_MS) {
    rateBuckets.set(ip, { windowStart: now, count: 1 })
    return false
  }
  if (entry.count >= RATE_MAX_REQUESTS) {
    return true
  }
  entry.count += 1
  return false
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    if (req.body && typeof req.body === 'object') {
      resolve(req.body)
      return
    }
    let size = 0
    const chunks = []
    req.on('data', (chunk) => {
      size += chunk.length
      if (size > MAX_BODY_BYTES) {
        reject(Object.assign(new Error('Payload too large'), { status: 413 }))
        req.destroy()
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8')
        resolve(raw ? JSON.parse(raw) : {})
      } catch {
        reject(Object.assign(new Error('Invalid JSON payload'), { status: 400 }))
      }
    })
    req.on('error', () => {
      reject(Object.assign(new Error('Stream error'), { status: 400 }))
    })
  })
}

function sendJson(res, status, data) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.end(JSON.stringify(data))
}

export function sanitizeChatPayload(body) {
  if (!body || typeof body !== 'object') {
    return { error: 'Invalid request body.', status: 400 }
  }

  const message = typeof body.message === 'string' ? body.message.trim() : ''
  if (!message) {
    return { error: 'Message is required.', status: 400 }
  }
  if (message.length > MAX_MESSAGE_CHARS) {
    return { error: `Message exceeds ${MAX_MESSAGE_CHARS} characters.`, status: 400 }
  }

  const rawHistory = Array.isArray(body.history) ? body.history : []
  const history = rawHistory
    .filter(
      (item) =>
        item &&
        (item.role === 'user' || item.role === 'assistant') &&
        typeof item.text === 'string' &&
        item.text.trim().length > 0
    )
    .slice(-MAX_HISTORY_ITEMS)
    .map((item) => ({
      role: item.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: item.text.trim().slice(0, 1200) }],
    }))

  return { message, history }
}

export async function handleChatRequest(req, res, envKey) {
  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed' })
    return
  }

  const ip = getClientIp(req)
  if (isRateLimited(ip)) {
    sendJson(res, 429, { error: 'Too many requests. Please wait a moment.' })
    return
  }

  let body
  try {
    body = await readJsonBody(req)
  } catch (err) {
    sendJson(res, err.status || 400, { error: err.message || 'Invalid request' })
    return
  }

  const parsed = sanitizeChatPayload(body)
  if (parsed.error) {
    sendJson(res, parsed.status, { error: parsed.error })
    return
  }

  const apiKey = (envKey || process.env.GEMINI_API_KEY || '').trim()
  if (!apiKey) {
    sendJson(res, 503, { error: 'Live assistant not configured' })
    return
  }

  const contents = [
    ...parsed.history,
    { role: 'user', parts: [{ text: parsed.message }] },
  ]

  const encodedKey = encodeURIComponent(apiKey)
  const endpoints = [
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodedKey}`,
    ...(apiKey.startsWith('AQ.')
      ? [
          `https://aiplatform.googleapis.com/v1/publishers/google/models/gemini-2.5-flash:generateContent?key=${encodedKey}`,
        ]
      : []),
  ]

  const payload = JSON.stringify({
    systemInstruction: { parts: [{ text: ADVOCATE_SYSTEM_PROMPT }] },
    contents,
    generationConfig: {
      temperature: 0.85,
      maxOutputTokens: 260,
      topP: 0.95,
      thinkingConfig: { thinkingBudget: 0 },
    },
  })

  for (const url of endpoints) {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), UPSTREAM_TIMEOUT_MS)
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload,
        signal: controller.signal,
      })

      if (!response.ok) continue

      const data = await response.json()
      const replyText = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim()
      if (replyText) {
        sendJson(res, 200, { text: replyText, source: 'chamber-live' })
        return
      }
    } catch {
      // Try next endpoint or return sanitized error
    } finally {
      clearTimeout(timer)
    }
  }

  sendJson(res, 502, { error: 'Upstream legal assistant unavailable' })
}

export default async function handler(req, res) {
  return handleChatRequest(req, res, process.env.GEMINI_API_KEY)
}
