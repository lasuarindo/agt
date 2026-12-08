import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Section } from '@/shared/ui/Section'
import {
  CategoryPicker,
  FormStatus,
  PrivacyNote,
  SubmitButton,
  TextAreaField,
  TextField,
} from './fields'
import { useContactForm, type ContactFormData } from './use-contact-form'

interface FieldConfig {
  id: 'name' | 'email' | 'company' | 'phone'
  labelKey: string
  placeholderKey: string
  type?: string
  required?: boolean
  autoComplete?: string
}

/** Field list as data, so a new field is one entry, not a new block of JSX. */
const TEXT_FIELDS: FieldConfig[] = [
  { id: 'name', labelKey: 'form.nameLabel', placeholderKey: 'form.namePlaceholder', required: true, autoComplete: 'name' },
  { id: 'email', labelKey: 'form.emailLabel', placeholderKey: 'form.emailPlaceholder', type: 'email', required: true, autoComplete: 'email' },
  { id: 'company', labelKey: 'form.companyLabel', placeholderKey: 'form.companyPlaceholder', autoComplete: 'organization' },
  { id: 'phone', labelKey: 'form.phoneLabel', placeholderKey: 'form.phonePlaceholder', type: 'tel', autoComplete: 'tel' },
]

/**
 * Variant E, the refactor. Fields come from a config list, validation is local
 * and inline, and the whole form is one sheet with an identity strip instead of
 * a card beside a card. Error copy is inline for now; it moves to i18n when the
 * variant is implemented.
 */
export default function FormSheet({ id = 'contact-form-e' }: { id?: string }) {
  const { t } = useTranslation('contact')
  const { formData, isSubmitting, submitStatus, handleChange, setField, handleSubmit } = useContactForm()
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({})

  const responseTimes = t('form.response', { returnObjects: true }) as { label: string; time: string }[]
  const guarantees = t('form.guarantee', { returnObjects: true }) as string[]

  const validate = (): boolean => {
    const next: Partial<Record<keyof ContactFormData, string>> = {}
    if (!formData.name.trim()) next.name = 'Wajib diisi'
    if (!formData.email.trim()) next.email = 'Wajib diisi'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) next.email = 'Format email tidak valid'
    if (!formData.subject.trim()) next.subject = 'Wajib diisi'
    if (!formData.message.trim()) next.message = 'Wajib diisi'

    setErrors(next)
    const first = Object.keys(next)[0]
    if (first) document.getElementById(first)?.focus()
    return Object.keys(next).length === 0
  }

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    if (!validate()) {
      event.preventDefault()
      return
    }
    void handleSubmit(event)
  }

  return (
    <Section
      id={id}
      eyebrow={t('form.eyebrow')}
      title={
        <>
          {t('form.titleTop')} <span className="text-gold-deep">{t('form.titleHighlight')}</span>
        </>
      }
      lead={t('form.desc')}
      tone="paper"
    >
      <div className="border border-line bg-paper">
        {/* Identity strip */}
        <div className="flex flex-wrap items-center gap-3 border-b border-line px-5 py-3 md:px-8">
          <span className="inline-flex h-6 items-center border border-line px-2 text-xs font-medium tabular-nums text-gold-deep">
            AG
          </span>
          <span className="text-[0.625rem] font-medium uppercase tracking-[0.16em] text-gold-deep">
            {t('form.eyebrow')}
          </span>
          <span aria-hidden="true" className="h-px flex-1 bg-line" />
          <span className="text-[0.625rem] tabular-nums uppercase tracking-[0.14em] text-muted">
            {responseTimes[0]?.time}
          </span>
        </div>

        <div className="grid lg:grid-cols-[1fr_19rem]">
          <form noValidate onSubmit={onSubmit} className="p-5 md:p-8">
            <FormStatus status={submitStatus} />

            <CategoryPicker value={formData.category} onChange={(value) => setField('category', value)} />

            {/* Fields from config */}
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {TEXT_FIELDS.map((field) => (
                <TextField
                  key={field.id}
                  id={field.id}
                  label={t(field.labelKey)}
                  placeholder={t(field.placeholderKey)}
                  type={field.type}
                  required={field.required}
                  autoComplete={field.autoComplete}
                  value={formData[field.id]}
                  onChange={handleChange}
                  error={errors[field.id]}
                />
              ))}
            </div>

            <div className="mt-6 space-y-4">
              <TextField
                id="subject"
                label={t('form.subjectLabel')}
                required
                value={formData.subject}
                onChange={handleChange}
                placeholder={t('form.subjectPlaceholder')}
                error={errors.subject}
              />
              <TextAreaField
                id="message"
                label={t('form.messageLabel')}
                required
                value={formData.message}
                onChange={handleChange}
                placeholder={t('form.messagePlaceholder')}
                hint={t('form.charCount', { n: formData.message.length })}
                error={errors.message}
              />
            </div>

            <div className="mt-6 flex flex-col gap-4 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-[52ch]">
                <PrivacyNote />
              </div>
              <SubmitButton isSubmitting={isSubmitting} submitStatus={submitStatus} className="shrink-0" />
            </div>
          </form>

          <aside className="border-t border-line bg-cream p-5 md:p-6 lg:border-l lg:border-t-0">
            <p className="text-[0.625rem] font-medium uppercase tracking-[0.16em] text-gold-deep">
              {t('form.responseTitle')}
            </p>
            <dl className="mt-3 divide-y divide-line text-sm">
              {responseTimes.map((item) => (
                <div key={item.label} className="flex items-baseline justify-between gap-3 py-2.5">
                  <dt className="text-muted">{item.label}</dt>
                  <dd className="shrink-0 tabular-nums">{item.time}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 border-t border-line pt-4">
              <p className="text-[0.625rem] font-medium uppercase tracking-[0.16em] text-gold-deep">
                {t('form.guaranteeTitle')}
              </p>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                {guarantees.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-gold" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </Section>
  )
}
