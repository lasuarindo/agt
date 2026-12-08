import { useEffect, useState } from 'react'

export interface ContactFormData {
  name: string
  email: string
  company: string
  phone: string
  category: string
  subject: string
  message: string
}

const EMPTY: ContactFormData = {
  name: '',
  email: '',
  company: '',
  phone: '',
  category: 'general',
  subject: '',
  message: '',
}

export interface ContactSubmitResult {
  ok: boolean
}

/**
 * Submit seam. The API endpoint is still being built, so this resolves after a
 * short delay. When it exists, replace the body with the real request and map a
 * non-2xx response to { ok: false }. Nothing else in the form needs to change.
 */
async function sendContactMessage(data: ContactFormData): Promise<ContactSubmitResult> {
  void data
  await new Promise((resolve) => setTimeout(resolve, 1500))
  return { ok: true }
}

function readDraft(key: string): ContactFormData {
  if (typeof window === 'undefined') return EMPTY
  try {
    const stored = window.localStorage.getItem(key)
    if (!stored) return EMPTY
    return { ...EMPTY, ...(JSON.parse(stored) as Partial<ContactFormData>) }
  } catch {
    return EMPTY
  }
}

/**
 * One state machine for every contact-form layout. `draftKey` opts into keeping
 * the draft in local storage; the submit goes through the `sendContactMessage`
 * seam. Success stays on screen until the user edits a field again.
 */
export function useContactForm({ draftKey }: { draftKey?: string } = {}) {
  const [formData, setFormData] = useState<ContactFormData>(() =>
    draftKey ? readDraft(draftKey) : EMPTY,
  )
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  useEffect(() => {
    if (!draftKey || typeof window === 'undefined') return
    if (submitStatus === 'success') {
      window.localStorage.removeItem(draftKey)
      return
    }
    window.localStorage.setItem(draftKey, JSON.stringify(formData))
  }, [draftKey, formData, submitStatus])

  const setField = (name: keyof ContactFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
    setSubmitStatus((prev) => (prev === 'idle' ? prev : 'idle'))
  }

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setField(event.target.name as keyof ContactFormData, event.target.value)

  const send = async () => {
    setIsSubmitting(true)
    const result = await sendContactMessage(formData)
    setIsSubmitting(false)
    setSubmitStatus(result.ok ? 'success' : 'error')
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    void send()
  }

  const retry = () => {
    void send()
  }

  return { formData, isSubmitting, submitStatus, setField, handleChange, handleSubmit, retry }
}
