import { useEffect, useRef } from 'react'
import CallbackFormCard from './CallbackFormCard'

export default function CallbackModal({
  open,
  onClose,
  defaultService,
  title = 'Request a Callback',
  subtitle = 'Share your details — opens directly in WhatsApp with Adv. Vivek Wankhade',
  buttonText = 'Send via WhatsApp',
}) {
  const closeBtnRef = useRef(null)

  useEffect(() => {
    if (!open) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const timer = setTimeout(() => closeBtnRef.current?.focus(), 60)

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = prevOverflow
      clearTimeout(timer)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="cb-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="cb-modal-box">
        <button
          ref={closeBtnRef}
          type="button"
          className="cb-modal-close"
          onClick={onClose}
          aria-label="Close callback form"
        >
          &times;
        </button>
        <CallbackFormCard
          defaultService={defaultService}
          title={title}
          subtitle={subtitle}
          buttonText={buttonText}
          id="modal-callback-form"
        />
      </div>
    </div>
  )
}
