import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { X } from 'lucide-react'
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
import { MESSAGE_MAX, MESSAGE_MIN, SUBJECT_MAX } from './limits'
import {
  validateContactForm,
  type ContactFieldErrorCode,
} from './validate-contact-form'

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

const FIELD_LABEL_KEYS: Partial<Record<keyof ContactFormData, string>> = {
  name: 'form.nameLabel',
  email: 'form.emailLabel',
  subject: 'form.subjectLabel',
  message: 'form.messageLabel',
}

/**
 * Variant E, the refactor. Fields come from a config list, validation is a pure
 * function with an inline error summary, the submit has explicit success and
 * failure states with retry, and the draft survives a reload. The API endpoint
 * is a single seam in `useContactForm`; error copy is in i18n.
 */
export default function FormSheet({ id = 'contact-form-e' }: { id?: string }) {
  const { t } = useTranslation(['contact', 'common'])
  const { formData, isSubmitting, submitStatus, handleChange, setField, handleSubmit, retry, clearStatus } =
    useContactForm({ draftKey: 'contact-form-draft' })
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, ContactFieldErrorCode>>>({})
  const [trap, setTrap] = useState('')

  const responseTimes = t('form.response', { returnObjects: true }) as { label: string; time: string }[]
  const guarantees = t('form.guarantee', { returnObjects: true }) as string[]
  const errorCount = Object.keys(errors).length

  const errorFor = (field: keyof ContactFormData) =>
    errors[field]
      ? t(`form.errors.${errors[field]}`, { min: MESSAGE_MIN, max: MESSAGE_MAX })
      : undefined

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (trap.trim()) return

    const list = validateContactForm(formData)
    const next: Partial<Record<keyof ContactFormData, ContactFieldErrorCode>> = {}
    for (const item of list) next[item.field] = item.code
    setErrors(next)

    if (list.length > 0) {
      document.getElementById(list[0].field)?.focus()
      return
    }

    handleSubmit(event)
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
            <FormStatus status={submitStatus} onDismiss={clearStatus} />

            {submitStatus === 'error' && (
              <div role="alert" className="mb-6 border border-line bg-cream p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium">{t('form.errorTitle')}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{t('form.errorDesc')}</p>
                  </div>
                  <button
                    type="button"
                    onClick={clearStatus}
                    aria-label={t('common:dialog.close')}
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center text-muted transition-colors hover:text-ink"
                  >
                    <X aria-hidden="true" className="h-4 w-4" />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={retry}
                  className="u-step mt-3 inline-flex min-h-11 items-center gap-2 border border-line bg-paper px-4 text-sm font-medium hover:border-gold"
                >
                  {t('form.retry')}
                </button>
              </div>
            )}

            {errorCount > 0 && (
              <div role="alert" className="mb-6 border border-line bg-cream p-4">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-medium">{t('form.errorSummary', { n: errorCount })}</p>
                  <button
                    type="button"
                    onClick={() => setErrors({})}
                    aria-label={t('common:dialog.close')}
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center text-muted transition-colors hover:text-ink"
                  >
                    <X aria-hidden="true" className="h-4 w-4" />
                  </button>
                </div>
                <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                  {Object.keys(errors).map((field) => (
                    <li key={field}>
                      <a
                        href={`#${field}`}
                        className="text-gold-deep underline underline-offset-4"
                      >
                        {t(FIELD_LABEL_KEYS[field as keyof ContactFormData] ?? 'form.subjectLabel')}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Honeypot: hidden from people, filled by bots. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
            >
              <label htmlFor="company-website">Website</label>
              <input
                id="company-website"
                name="company-website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={trap}
                onChange={(event) => setTrap(event.target.value)}
              />
            </div>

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
                  error={errorFor(field.id)}
                />
              ))}
            </div>

            <div className="mt-6 space-y-4">
              <TextField
                id="subject"
                label={t('form.subjectLabel')}
                value={formData.subject}
                onChange={handleChange}
                placeholder={t('form.subjectPlaceholder')}
                maxLength={SUBJECT_MAX}
                error={errorFor('subject')}
              />
              <TextAreaField
                id="message"
                label={t('form.messageLabel')}
                required
                value={formData.message}
                onChange={handleChange}
                placeholder={t('form.messagePlaceholder')}
                maxLength={MESSAGE_MAX}
                hint={t('form.charCountLimit', { n: formData.message.length, max: MESSAGE_MAX })}
                error={errorFor('message')}
              />
            </div>

            <div className="mt-6 flex flex-col gap-4 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-[52ch]">
                <PrivacyNote />
              </div>
              <SubmitButton isSubmitting={isSubmitting} className="shrink-0" />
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
