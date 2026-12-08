import { useEffect, useState } from 'react'
import { DEFAULT_CONTACT_CATEGORY } from './categories'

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
  category: DEFAULT_CONTACT_CATEGORY,
  subject: '',
  message: '',
}

export interface ContactSubmitResult {
  ok: boolean
}

const CONTACT_ENDPOINT = 'https://mail.authenticguards.com/contact'

/**
 * Submit to the contact API. The contract is `name`, `email`, `message`
 * (10 to 2000 characters) plus optional `company`, `phone` and `subject`.
 * `category` is not part of the contract yet, so it is not sent. A non-2xx
 * response or a network failure returns { ok: false }; the form keeps the input
 * and offers a retry.
 */
async function sendContactMessage(data: ContactFormData): Promise<ContactSubmitResult> {
  const payload = {
    name: data.name.trim(),
    email: data.email.trim(),
    message: data.message.trim(),
    ...(data.company.trim() ? { company: data.company.trim() } : {}),
    ...(data.phone.trim() ? { phone: data.phone.trim() } : {}),
    ...(data.subject.trim() ? { subject: data.subject.trim() } : {}),
  }

  try {
    const response = await fetch(CONTACT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    })
    return { ok: response.ok }
  } catch {
    return { ok: false }
  }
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

    if (result.ok) {
      // Flush the form and let the draft effect clear storage, keep the confirmation.
      setFormData(EMPTY)
      setSubmitStatus('success')
    } else {
      setSubmitStatus('error')
    }
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    void send()
  }

  const retry = () => {
    void send()
  }

  const clearStatus = () => setSubmitStatus('idle')

  return {
    formData,
    isSubmitting,
    submitStatus,
    setField,
    handleChange,
    handleSubmit,
    retry,
    clearStatus,
  }
}
