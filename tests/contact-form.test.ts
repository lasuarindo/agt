import { describe, expect, it } from 'vitest'
import { validateContactForm } from '@/pages/contact/sections/form/validate-contact-form'
import type { ContactFormData } from '@/pages/contact/sections/form/use-contact-form'

const valid: ContactFormData = {
  name: 'Rina',
  email: 'rina@example.com',
  company: 'Contoh',
  phone: '',
  category: 'general',
  subject: 'Tanya label',
  message: 'Halo, saya ingin bertanya.',
}

describe('validateContactForm', () => {
  it('accepts a complete message', () => {
    expect(validateContactForm(valid)).toEqual([])
  })

  it('flags every required field when empty', () => {
    const errors = validateContactForm({ ...valid, name: '', email: '', subject: '', message: '' })
    expect(errors.map((error) => error.field)).toEqual(['name', 'email', 'subject', 'message'])
    expect(errors.every((error) => error.code === 'required')).toBe(true)
  })

  it('treats whitespace as empty', () => {
    const errors = validateContactForm({ ...valid, name: '   ', message: '\n' })
    expect(errors).toEqual([
      { field: 'name', code: 'required' },
      { field: 'message', code: 'required' },
    ])
  })

  it('flags an invalid email', () => {
    expect(validateContactForm({ ...valid, email: 'rina@' })).toEqual([
      { field: 'email', code: 'email' },
    ])
  })

  it('does not require company or phone', () => {
    expect(validateContactForm({ ...valid, company: '', phone: '' })).toEqual([])
  })
})
