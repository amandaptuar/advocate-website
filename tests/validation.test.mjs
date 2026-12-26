import test from 'node:test'
import assert from 'node:assert/strict'
import {
  validateConsultationForm,
  buildWhatsAppConsultationUrl,
  validateChatInput,
  MAX_CHAT_INPUT_LENGTH,
} from '../src/utils/validation.js'

test('validateConsultationForm rejects empty or invalid inputs', () => {
  const res = validateConsultationForm({
    name: 'A',
    phone: '12345',
    email: 'not-an-email',
    service: '',
    message: 'hi',
  })
  assert.equal(res.valid, false)
  assert.ok(res.errors.name)
  assert.ok(res.errors.phone)
  assert.ok(res.errors.email)
  assert.ok(res.errors.message)
})

test('validateConsultationForm accepts valid inputs without optional email', () => {
  const res = validateConsultationForm({
    name: '  Rohan   Patil ',
    phone: '+91 98765 43210',
    email: '',
    service: 'Property Verification & Due Diligence',
    message: 'Need 30-year title search for Baner flat.',
  })
  assert.equal(res.valid, true)
  assert.deepEqual(res.errors, {})
  assert.equal(res.cleaned.name, 'Rohan Patil')
})

test('buildWhatsAppConsultationUrl encodes fields safely on wa.me', () => {
  const url = buildWhatsAppConsultationUrl({
    name: 'Rohan Patil',
    phone: '9876543210',
    email: 'rohan@example.com',
    service: 'RERA Compliance',
    message: 'Builder delayed possession by 2 years.',
  })
  assert.ok(url.startsWith('https://wa.me/917499768417?text='))
  const decoded = decodeURIComponent(url.split('?text=')[1])
  assert.ok(decoded.includes('Rohan Patil'))
  assert.ok(decoded.includes('RERA Compliance'))
})

test('validateChatInput enforces non-empty and max length', () => {
  assert.equal(validateChatInput('   ').valid, false)
  assert.equal(validateChatInput('x'.repeat(MAX_CHAT_INPUT_LENGTH + 1)).valid, false)
  const ok = validateChatInput('  What is 7/12 extract?  ')
  assert.equal(ok.valid, true)
  assert.equal(ok.value, 'What is 7/12 extract?')
})
