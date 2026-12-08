import type { ContactFormData } from './use-contact-form'

export type ContactFieldErrorCode = 'required' | 'email'

export interface ContactFieldError {
  field: keyof ContactFormData
  code: ContactFieldErrorCode
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Pure validation for the contact form. Returns error codes, not copy, so the
 * UI can translate them and tests can assert on the shape.
 */
export function validateContactForm(data: ContactFormData): ContactFieldError[] {
  const errors: ContactFieldError[] = []

  if (!data.name.trim()) errors.push({ field: 'name', code: 'required' })

  if (!data.email.trim()) errors.push({ field: 'email', code: 'required' })
  else if (!EMAIL_PATTERN.test(data.email.trim())) errors.push({ field: 'email', code: 'email' })

  if (!data.subject.trim()) errors.push({ field: 'subject', code: 'required' })
  if (!data.message.trim()) errors.push({ field: 'message', code: 'required' })

  return errors
}
