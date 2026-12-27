import { useState } from 'react'
import { validateConsultationForm, buildWhatsAppConsultationUrl } from '../utils/validation'
import { WhatsAppIcon } from './Icons'

export default function CallbackFormCard({
  defaultService = 'Property Verification & Due Diligence',
  title = 'Request a Callback',
  subtitle = 'Get direct WhatsApp guidance from Adv. Vivek Wankhade',
  buttonText = 'Request Callback',
  id = 'callback-form',
}) {
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const form = e.target
    const { valid, errors: nextErrors, cleaned } = validateConsultationForm({
      name: form.elements.name?.value,
      phone: form.elements.phone?.value,
      email: form.elements.email?.value,
      service: defaultService,
      message: form.elements.message?.value,
    })

    if (!valid) {
      setErrors(nextErrors)
      setStatus('')
      return
    }

    setErrors({})
    const url = buildWhatsAppConsultationUrl(cleaned)
    window.open(url, '_blank', 'noopener,noreferrer')
    setStatus('Opening WhatsApp with your request...')
    form.reset()
  }

  return (
    <div className="cb-card-form" id={id}>
      <div className="cb-card-head">
        <h3>{title}</h3>
        <p>{subtitle}</p>
      </div>
      <form onSubmit={handleSubmit} noValidate>
        <div className="cb-fg">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            aria-label="Your Name"
            aria-invalid={Boolean(errors.name)}
            required
          />
          {errors.name && <div className="cb-ferr" role="alert">{errors.name}</div>}
        </div>
        <div className="cb-fg">
          <input
            type="tel"
            name="phone"
            placeholder="Your Contact No."
            aria-label="Your Contact Number"
            aria-invalid={Boolean(errors.phone)}
            required
          />
          {errors.phone && <div className="cb-ferr" role="alert">{errors.phone}</div>}
        </div>
        <div className="cb-fg">
          <input
            type="email"
            name="email"
            placeholder="Your Email (Optional)"
            aria-label="Your Email"
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <div className="cb-ferr" role="alert">{errors.email}</div>}
        </div>
        <div className="cb-fg">
          <textarea
            name="message"
            rows="3"
            placeholder="Share your requirements with us."
            aria-label="Share your requirements"
            aria-invalid={Boolean(errors.message)}
            required
          />
          {errors.message && <div className="cb-ferr" role="alert">{errors.message}</div>}
        </div>
        <button type="submit" className="cb-submit-wa">
          <WhatsAppIcon size={18} />
          <span>{buttonText}</span>
        </button>
        {status && <div className="cb-fstatus" role="status">{status}</div>}
      </form>
    </div>
  )
}
