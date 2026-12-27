import { useState, useRef, useEffect } from 'react'
import { askAdvocateAssistant } from '../services/legalChatService'
import { validateChatInput, MAX_CHAT_INPUT_LENGTH } from '../utils/validation'
import { ChatBubbleIcon, SendIcon, WhatsAppIcon } from './Icons'

const QUICK_PROMPTS = [
  'Property Title Search',
  'MahaRERA Help',
  'Bail & Criminal',
  'Book Consultation',
]

const INITIAL_MESSAGES = [
  {
    id: 'welcome',
    role: 'assistant',
    text: `Namaste! How can **Adv. Vivek Wankhade's** legal desk assist you today?`,
  },
]

function formatMessage(text) {
  const lines = String(text ?? '').split('\n')
  return lines.map((line, i) => {
    const trimmed = line.trim()
    const isBullet =
      trimmed.startsWith('•') ||
      trimmed.startsWith('- ') ||
      trimmed.startsWith('* ')
    const normalized = isBullet
      ? `• ${trimmed.replace(/^([•\-*])\s*/, '')}`
      : line

    const parts = normalized.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, j) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={j}>{part.slice(2, -2)}</strong>
      }
      if (part.startsWith('*') && part.endsWith('*')) {
        return <em key={j}>{part.slice(1, -1)}</em>
      }
      return part
    })

    return (
      <div
        key={i}
        className={isBullet ? 'cb-msg-bullet' : 'cb-msg-line'}
        style={{ minHeight: trimmed === '' ? '6px' : 'auto' }}
      >
        {parts}
      </div>
    )
  })
}

export default function LegalChatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState(INITIAL_MESSAGES)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bodyRef = useRef(null)
  const inputRef = useRef(null)
  const toggleBtnRef = useRef(null)

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight
    }
  }, [messages, loading, open])

  useEffect(() => {
    if (!open) return

    const timer = setTimeout(() => inputRef.current?.focus(), 160)
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleBtnRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const sendMessage = async (textToSend) => {
    if (loading) return
    const check = validateChatInput(textToSend ?? input)
    if (!check.valid) return

    const userMsg = { id: `u-${Date.now()}`, role: 'user', text: check.value }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setLoading(true)

    const { text } = await askAdvocateAssistant(messages, check.value)

    setMessages((prev) => [
      ...prev,
      { id: `a-${Date.now()}`, role: 'assistant', text },
    ])
    setLoading(false)
  }

  const lastUserQuery =
    [...messages].reverse().find((m) => m.role === 'user')?.text ||
    'Legal consultation inquiry'

  const whatsappUrl = `https://wa.me/917499768417?text=${encodeURIComponent(
    `Hello Adv. Vivek Wankhade, I need legal assistance regarding: ${lastUserQuery}`
  )}`

  return (
    <>
      <a
        href="https://wa.me/917499768417?text=Hello%20Adv.%20Vivek%20Wankhade%2C%20I%20would%20like%20to%20inquire%20about%20legal%20consultation."
        target="_blank"
        rel="noopener noreferrer"
        className="wa-float-btn"
        title="WhatsApp Adv. Vivek Wankhade"
        aria-label="Chat with Adv. Vivek Wankhade on WhatsApp"
      >
        <WhatsAppIcon size={24} fill="#ffffff" />
      </a>

      <div className="floating-actions-stack">
        <button
          ref={toggleBtnRef}
          type="button"
          className={`chat-fab-btn ${open ? 'is-open' : ''}`}
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close Legal Assistant' : 'Open Legal Assistant'}
          aria-expanded={open}
          title="Adv. Vivek Wankhade — Legal Assistant"
        >
          {open ? (
            <span className="chat-fab-close" aria-hidden="true">&times;</span>
          ) : (
            <ChatBubbleIcon size={27} />
          )}
          {!open && <span className="chat-fab-online-dot" aria-hidden="true" />}
          {!open && <span className="chat-fab-ping" aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <div className="cb-window" role="dialog" aria-modal="false" aria-label="Adv. Vivek Wankhade Legal Assistant">
          <div className="cb-header">
            <div className="cb-header-left">
              <div className="cb-avatar">
                <img src="/image.png" alt="Adv. Vivek Wankhade" />
                <span className="cb-status-dot" aria-hidden="true" />
              </div>
              <div className="cb-title-group">
                <div className="cb-title">Adv. Vivek Wankhade</div>
                <div className="cb-subtitle">Legal Home Solutions</div>
              </div>
            </div>
            <div className="cb-header-actions">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cb-wa-icon-btn"
                title="Continue on WhatsApp"
                aria-label="Continue conversation on WhatsApp"
              >
                <WhatsAppIcon size={17} fill="#ffffff" />
              </a>
              <button
                type="button"
                className="cb-close-btn"
                onClick={() => {
                  setOpen(false)
                  toggleBtnRef.current?.focus()
                }}
                aria-label="Close chat"
              >
                &times;
              </button>
            </div>
          </div>

          <div className="cb-body" ref={bodyRef} aria-live="polite" aria-relevant="additions">
            {messages.map((m) => (
              <div key={m.id} className={`cb-row ${m.role === 'user' ? 'cb-row-user' : 'cb-row-bot'}`}>
                <div className={`cb-bubble ${m.role === 'user' ? 'cb-bubble-user' : 'cb-bubble-bot'}`}>
                  {formatMessage(m.text)}
                </div>
              </div>
            ))}

            {loading && (
              <div className="cb-row cb-row-bot" aria-label="Typing reply">
                <div className="cb-bubble cb-bubble-bot cb-typing">
                  <span /><span /><span />
                </div>
              </div>
            )}

            {messages.length === 1 && !loading && (
              <div className="cb-quick-chips">
                {QUICK_PROMPTS.map((q) => (
                  <button
                    type="button"
                    key={q}
                    className="cb-quick-chip"
                    onClick={() => sendMessage(q)}
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form
            className="cb-input-bar"
            onSubmit={(e) => {
              e.preventDefault()
              sendMessage()
            }}
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              maxLength={MAX_CHAT_INPUT_LENGTH}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a legal question..."
              aria-label="Ask a legal question"
              disabled={loading}
            />
            <button type="submit" disabled={!input.trim() || loading} aria-label="Send message">
              <SendIcon size={16} />
            </button>
          </form>
        </div>
      )}
    </>
  )
}
