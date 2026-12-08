import { describe, expect, it, afterEach, vi } from 'vitest'
import { act, renderHook, waitFor } from '@testing-library/react'
import type { FormEvent } from 'react'
import { validateContactForm } from '@/pages/contact/sections/form/validate-contact-form'
import { useContactForm, type ContactFormData } from '@/pages/contact/sections/form/use-contact-form'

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

describe('useContactForm', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  const fill = (result: { current: ReturnType<typeof useContactForm> }) => {
    act(() => {
      result.current.setField('name', 'Rina')
      result.current.setField('email', 'rina@example.com')
      result.current.setField('subject', 'Tanya label')
      result.current.setField('message', 'Halo, ini pesan uji.')
    })
  }

  it('flushes the fields after a successful send', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true }))
    const { result } = renderHook(() => useContactForm())
    fill(result)

    await act(async () => {
      result.current.handleSubmit({ preventDefault: () => {} } as FormEvent)
    })

    await waitFor(() => expect(result.current.submitStatus).toBe('success'))
    expect(result.current.formData).toEqual({
      name: '',
      email: '',
      company: '',
      phone: '',
      category: 'general',
      subject: '',
      message: '',
    })
  })

  it('keeps the input when the send fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false }))
    const { result } = renderHook(() => useContactForm())
    fill(result)

    await act(async () => {
      result.current.handleSubmit({ preventDefault: () => {} } as FormEvent)
    })

    await waitFor(() => expect(result.current.submitStatus).toBe('error'))
    expect(result.current.formData.name).toBe('Rina')
    expect(result.current.formData.message).toBe('Halo, ini pesan uji.')
  })

  it('clears the stored draft after a successful send', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true }))
    window.localStorage.setItem('test-draft', JSON.stringify({ name: 'Rina' }))

    const { result } = renderHook(() => useContactForm({ draftKey: 'test-draft' }))
    await act(async () => {
      result.current.handleSubmit({ preventDefault: () => {} } as FormEvent)
    })

    await waitFor(() => expect(result.current.submitStatus).toBe('success'))
    expect(window.localStorage.getItem('test-draft')).toBeNull()
    window.localStorage.removeItem('test-draft')
  })
})
