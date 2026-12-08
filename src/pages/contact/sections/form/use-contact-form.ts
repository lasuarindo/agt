import { useState } from 'react'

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

/**
 * One state machine for every contact-form layout. The submit keeps the current
 * local behaviour (no backend is wired yet); variants differ only in how the
 * fields are composed.
 */
export function useContactForm() {
  const [formData, setFormData] = useState<ContactFormData>(EMPTY)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const setField = (name: keyof ContactFormData, value: string) =>
    setFormData((prev) => ({ ...prev, [name]: value }))

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setField(event.target.name as keyof ContactFormData, event.target.value)

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setSubmitStatus('success')
    setIsSubmitting(false)
    setTimeout(() => {
      setFormData(EMPTY)
      setSubmitStatus('idle')
    }, 3000)
  }

  return { formData, isSubmitting, submitStatus, setField, handleChange, handleSubmit }
}
