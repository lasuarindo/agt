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

  it('flags name, email and message when empty', () => {
    const errors = validateContactForm({ ...valid, name: '', email: '', subject: '', message: '' })
    expect(errors.map((error) => error.field)).toEqual(['name', 'email', 'message'])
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

  it('flags a message shorter than the minimum', () => {
    expect(validateContactForm({ ...valid, message: 'pendek' })).toEqual([
      { field: 'message', code: 'min' },
    ])
  })

  it('accepts a message at the minimum boundary', () => {
    expect(validateContactForm({ ...valid, message: '0123456789' })).toEqual([])
  })

  it('flags a message over the maximum', () => {
    expect(validateContactForm({ ...valid, message: 'a'.repeat(2001) })).toEqual([
      { field: 'message', code: 'max' },
    ])
  })

  it('does not require company, phone or subject', () => {
    expect(validateContactForm({ ...valid, company: '', phone: '', subject: '' })).toEqual([])
  })
})
