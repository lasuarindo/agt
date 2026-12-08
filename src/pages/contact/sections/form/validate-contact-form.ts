import type { ContactFormData } from './use-contact-form'
import { MESSAGE_MAX, MESSAGE_MIN } from './limits'

export type ContactFieldErrorCode = 'required' | 'email' | 'min' | 'max'

export interface ContactFieldError {
  field: keyof ContactFormData
  code: ContactFieldErrorCode
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Pure validation for the contact form. Returns error codes, not copy, so the
 * UI can translate them and tests can assert on the shape. Matches the API
 * contract: name, email and message are required; company, phone and subject
 * are optional; the message runs from 10 to 2000 characters.
 */
export function validateContactForm(data: ContactFormData): ContactFieldError[] {
  const errors: ContactFieldError[] = []

  if (!data.name.trim()) errors.push({ field: 'name', code: 'required' })

  if (!data.email.trim()) errors.push({ field: 'email', code: 'required' })
  else if (!EMAIL_PATTERN.test(data.email.trim())) errors.push({ field: 'email', code: 'email' })

  const message = data.message.trim()
  if (!message) errors.push({ field: 'message', code: 'required' })
  else if (message.length < MESSAGE_MIN) errors.push({ field: 'message', code: 'min' })
  else if (data.message.length > MESSAGE_MAX) errors.push({ field: 'message', code: 'max' })

  return errors
}
