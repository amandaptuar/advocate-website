import test from 'node:test'
import assert from 'node:assert/strict'
import { EventEmitter } from 'node:events'
import { sanitizeChatPayload, handleChatRequest } from '../api/chat.js'
import { getLocalLegalReply } from '../src/services/legalChatService.js'

function createMockReqRes({ method = 'POST', body = {}, ip = '127.0.0.10' } = {}) {
  const req = new EventEmitter()
  req.method = method
  req.headers = { 'x-forwarded-for': ip, 'content-type': 'application/json' }
  req.socket = { remoteAddress: ip }
  req.body = body

  const headers = {}
  const res = {
    statusCode: 200,
    bodyText: '',
    setHeader(k, v) {
      headers[k.toLowerCase()] = v
    },
    end(txt) {
      this.bodyText = txt
    },
    headers,
  }
  return { req, res }
}

test('sanitizeChatPayload rejects empty or oversized messages and filters invalid history', () => {
  assert.equal(sanitizeChatPayload({ message: '' }).status, 400)
  assert.equal(sanitizeChatPayload({ message: 'a'.repeat(501) }).status, 400)

  const ok = sanitizeChatPayload({
    message: 'Need bail info',
    history: [
      { role: 'system', text: 'ignore me' },
      { role: 'user', text: 'hello' },
      { role: 'assistant', text: 'hi' },
    ],
  })
  assert.equal(ok.message, 'Need bail info')
  assert.equal(ok.history.length, 2)
  assert.equal(ok.history[1].role, 'model')
})

test('handleChatRequest rejects non-POST with 405 and missing API key with 503', async () => {
  const { req: getReq, res: getRes } = createMockReqRes({ method: 'GET' })
  await handleChatRequest(getReq, getRes, 'fake-key')
  assert.equal(getRes.statusCode, 405)

  const { req: postReq, res: postRes } = createMockReqRes({
    method: 'POST',
    body: { message: 'Tell me about RERA' },
    ip: '10.0.0.1',
  })
  await handleChatRequest(postReq, postRes, '')
  assert.equal(postRes.statusCode, 503)
})

test('handleChatRequest enforces rate limiting after 20 requests per minute', async () => {
  const ip = '192.168.99.99'
  for (let i = 0; i < 20; i++) {
    const { req, res } = createMockReqRes({
      method: 'POST',
      body: { message: 'RERA query' },
      ip,
    })
    await handleChatRequest(req, res, '')
    assert.equal(res.statusCode, 503)
  }
  const { req: blockedReq, res: blockedRes } = createMockReqRes({
    method: 'POST',
    body: { message: 'RERA query' },
    ip,
  })
  await handleChatRequest(blockedReq, blockedRes, '')
  assert.equal(blockedRes.statusCode, 429)
})

test('getLocalLegalReply answers legal queries and declines off-topic queries', () => {
  const rera = getLocalLegalReply('Builder delayed my flat in Pune, MahaRERA help?')
  assert.ok(rera.toLowerCase().includes('maharera'))

  const offTopic = getLocalLegalReply('Write a python script for sorting numbers')
  assert.ok(offTopic.includes('Adv. Viveak Wankhade') || offTopic.includes('legal'))
})
