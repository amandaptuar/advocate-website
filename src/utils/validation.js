const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export const WHATSAPP_NUMBER = '917499768417'
export const MAX_CHAT_INPUT_LENGTH = 500

/**
 * Validates and sanitizes consultation inquiry form values.
 * Returns { valid: boolean, errors: Record<string, string>, cleaned: object }.
 */
export function validateConsultationForm(raw) {
  const name = String(raw?.name ?? '').trim().replace(/\s+/g, ' ')
  const phone = String(raw?.phone ?? '').trim()
  const email = String(raw?.email ?? '').trim()
  const service = String(raw?.service ?? '').trim()
  const message = String(raw?.message ?? '').trim()

  const errors = {}

  if (name.length < 2 || name.length > 100) {
    errors.name = 'Please enter your full name (2–100 characters).'
  }

  const digitsOnly = phone.replace(/\D/g, '')
  if (digitsOnly.length < 10 || digitsOnly.length > 15) {
    errors.phone = 'Please enter a valid 10-digit phone number.'
  }

  if (email && !EMAIL_RE.test(email)) {
    errors.email = 'Please enter a valid email address.'
  }

  if (message.length < 5 || message.length > 2000) {
    errors.message = 'Please describe your legal query (at least 5 characters).'
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    cleaned: {
      name,
      phone,
      email,
      service: service || 'General Legal Consultation',
      message,
    },
  }
}

/**
 * Builds a sanitized WhatsApp URL for consultation submission.
 */
export function buildWhatsAppConsultationUrl(cleaned) {
  const text = `🏛️ *NEW LEGAL CONSULTATION INQUIRY*
━━━━━━━━━━━━━━━━━━━━━━
👤 *Full Name:* ${cleaned.name || 'Not specified'}
📱 *Phone Number:* ${cleaned.phone || 'Not specified'}
📧 *Email Address:* ${cleaned.email || 'Not specified'}
⚖️ *Service Required:* ${cleaned.service || 'General Legal Consultation'}
📝 *Legal Query Details:*
${cleaned.message || 'No additional message details provided.'}
━━━━━━━━━━━━━━━━━━━━━━
🌐 *Sent via Adv. Viveak Wankhade Legal Portal*`

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
}

/**
 * Validates and trims chatbot input before submission.
 */
export function validateChatInput(raw) {
  const cleaned = String(raw ?? '').trim().replace(/\s+/g, ' ')
  if (!cleaned) {
    return { valid: false, value: '', error: 'Please enter a question.' }
  }
  if (cleaned.length > MAX_CHAT_INPUT_LENGTH) {
    return {
      valid: false,
      value: cleaned.slice(0, MAX_CHAT_INPUT_LENGTH),
      error: `Please keep your question under ${MAX_CHAT_INPUT_LENGTH} characters.`,
    }
  }
  return { valid: true, value: cleaned, error: '' }
}
