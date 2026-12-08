import type { ChangeEventHandler, ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import type { ContactFormData } from './use-contact-form'
import {
  CheckCircle2,
  Loader2,
  Send,
  X,
} from 'lucide-react'
import { CONTACT_CATEGORIES } from './categories'
import { MESSAGE_MAX, SUBJECT_MAX } from './limits'

export type FieldLayout = 'stacked' | 'rows'

export const LABEL_CLASS = 'text-xs font-medium uppercase tracking-[0.14em] text-gold-deep'
const FIELD_CLASS =
  'w-full min-h-11 rounded-[var(--radius-card)] border border-line bg-paper px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-gold-deep'
const ROW_INPUT_CLASS = 'min-h-11 w-full border-0 bg-transparent px-0 py-2 text-sm text-ink placeholder:text-muted'

function Row({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <div className="grid gap-2 border-b border-line py-4 md:grid-cols-[10rem_1fr] md:items-baseline md:gap-6">
      {label}
      {children}
    </div>
  )
}

interface TextFieldProps {
  id: string
  label: string
  value: string
  onChange: ChangeEventHandler<HTMLInputElement>
  type?: string
  required?: boolean
  placeholder?: string
  autoComplete?: string
  layout?: FieldLayout
  error?: string
  maxLength?: number
}

export function TextField({
  id,
  label,
  value,
  onChange,
  type = 'text',
  required,
  placeholder,
  autoComplete,
  layout = 'stacked',
  error,
  maxLength,
}: TextFieldProps) {
  const labelEl = (
    <label htmlFor={id} className={LABEL_CLASS}>
      {label} {required && <span aria-hidden="true">*</span>}
    </label>
  )
  const inputEl = (
    <>
      <input
        id={id}
        type={type}
        name={id}
        required={required}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        maxLength={maxLength}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={layout === 'rows' ? ROW_INPUT_CLASS : FIELD_CLASS}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1 text-xs font-medium text-ink">
          {error}
        </p>
      )}
    </>
  )

  return layout === 'rows' ? <Row label={labelEl}>{inputEl}</Row> : (
    <div className="space-y-2">
      {labelEl}
      {inputEl}
    </div>
  )
}

interface TextAreaFieldProps {
  id: string
  label: string
  value: string
  onChange: ChangeEventHandler<HTMLTextAreaElement>
  required?: boolean
  placeholder?: string
  rows?: number
  hint?: string
  layout?: FieldLayout
  error?: string
  maxLength?: number
}

export function TextAreaField({
  id,
  label,
  value,
  onChange,
  required,
  placeholder,
  rows = 6,
  hint,
  layout = 'stacked',
  error,
  maxLength,
}: TextAreaFieldProps) {
  const labelEl = (
    <label htmlFor={id} className={LABEL_CLASS}>
      {label} {required && <span aria-hidden="true">*</span>}
    </label>
  )
  const areaEl = (
    <div>
      <textarea
        id={id}
        name={id}
        required={required}
        rows={rows}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        maxLength={maxLength}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${layout === 'rows' ? ROW_INPUT_CLASS : FIELD_CLASS} resize-y`}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1 text-xs font-medium text-ink">
          {error}
        </p>
      )}
      {hint && <p className="mt-1 text-right text-xs tabular-nums text-muted">{hint}</p>}
    </div>
  )

  return layout === 'rows' ? <Row label={labelEl}>{areaEl}</Row> : (
    <div className="space-y-2">
      {labelEl}
      {areaEl}
    </div>
  )
}

const CATEGORIES = CONTACT_CATEGORIES

export function CategoryPicker({
  value,
  onChange,
  layout = 'stacked',
}: {
  value: string
  onChange: (value: string) => void
  layout?: FieldLayout
}) {
  const { t } = useTranslation('contact')
  const labelId = 'contact-category-label'

  const buttons = (
    <div className="flex flex-wrap gap-2">
      {CATEGORIES.map(({ value: categoryValue, Icon }, index) => {
        const selected = value === categoryValue
        return (
          <button
            key={categoryValue}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(categoryValue)}
            className={`inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-card)] border px-3 py-2 text-xs transition-colors duration-200 ${
              selected
                ? 'border-gold-deep bg-paper text-ink'
                : 'border-line bg-paper/60 text-muted hover:border-gold hover:text-ink'
            }`}
          >
            <Icon aria-hidden="true" className={`h-3.5 w-3.5 ${selected ? 'text-gold-deep' : ''}`} />
            {t(`form.categories.${index}.label`)}
          </button>
        )
      })}
    </div>
  )

  if (layout === 'rows') {
    return (
      <div role="group" aria-labelledby={labelId} className="grid gap-2 border-b border-line py-4 md:grid-cols-[10rem_1fr] md:items-start md:gap-6">
        <p id={labelId} className={LABEL_CLASS}>
          {t('form.categoryLabel')} <span aria-hidden="true">*</span>
        </p>
        {buttons}
      </div>
    )
  }

  return (
    <div role="group" aria-labelledby={labelId}>
      <p id={labelId} className={LABEL_CLASS}>
        {t('form.categoryLabel')} <span aria-hidden="true">*</span>
      </p>
      <div className="mt-3">{buttons}</div>
    </div>
  )
}

export function ContactFields({
  formData,
  handleChange,
  setField,
  layout = 'stacked',
}: {
  formData: ContactFormData
  handleChange: ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>
  setField: (name: keyof ContactFormData, value: string) => void
  layout?: FieldLayout
}) {
  const { t } = useTranslation('contact')

  return (
    <>
      <CategoryPicker value={formData.category} onChange={(value) => setField('category', value)} layout={layout} />

      <div className={layout === 'rows' ? '' : 'grid gap-4 md:grid-cols-2'}>
        <TextField
          id="name"
          label={t('form.nameLabel')}
          required
          value={formData.name}
          onChange={handleChange}
          placeholder={t('form.namePlaceholder')}
          autoComplete="name"
          layout={layout}
        />
        <TextField
          id="email"
          type="email"
          label={t('form.emailLabel')}
          required
          value={formData.email}
          onChange={handleChange}
          placeholder={t('form.emailPlaceholder')}
          autoComplete="email"
          layout={layout}
        />
      </div>

      <div className={layout === 'rows' ? '' : 'grid gap-4 md:grid-cols-2'}>
        <TextField
          id="company"
          label={t('form.companyLabel')}
          value={formData.company}
          onChange={handleChange}
          placeholder={t('form.companyPlaceholder')}
          autoComplete="organization"
          layout={layout}
        />
        <TextField
          id="phone"
          type="tel"
          label={t('form.phoneLabel')}
          value={formData.phone}
          onChange={handleChange}
          placeholder={t('form.phonePlaceholder')}
          autoComplete="tel"
          layout={layout}
        />
      </div>

      <TextField
        id="subject"
        label={t('form.subjectLabel')}
        value={formData.subject}
        onChange={handleChange}
        placeholder={t('form.subjectPlaceholder')}
        maxLength={SUBJECT_MAX}
        layout={layout}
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
        layout={layout}
      />
    </>
  )
}

export function PrivacyNote() {
  const { t } = useTranslation('contact')
  const suffix = t('form.privacySuffix')

  return (
    <p className="flex items-start gap-2 text-xs leading-relaxed text-muted">
      <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
      <span>
        {t('form.privacyPrefix')}{' '}
        <Link to="/privacy-policy" className="font-medium text-gold-deep underline underline-offset-2">
          {t('form.privacyLink')}
        </Link>
        {suffix.startsWith('.') ? '' : ' '}
        {suffix}
      </span>
    </p>
  )
}

export function FormStatus({
  status,
  onDismiss,
}: {
  status: 'idle' | 'success' | 'error'
  onDismiss?: () => void
}) {
  const { t } = useTranslation(['contact', 'common'])

  return (
    <div
      role="status"
      aria-live="polite"
      className={status === 'success' ? 'mb-6 border border-line bg-paper p-4' : 'sr-only'}
    >
      {status === 'success' && (
        <div className="flex items-start gap-3">
          <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium">{t('form.successTitle')}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted">{t('form.successDesc')}</p>
          </div>
          {onDismiss && (
            <button
              type="button"
              onClick={onDismiss}
              aria-label={t('common:dialog.close')}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center text-muted transition-colors hover:text-ink"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export function SubmitButton({
  isSubmitting,
  className = '',
}: {
  isSubmitting: boolean
  className?: string
}) {
  const { t } = useTranslation('contact')

  return (
    <button
      type="submit"
      disabled={isSubmitting}
      className={`u-step inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-card)] bg-ink px-6 py-3 text-sm font-medium text-paper hover:bg-gold-deep disabled:pointer-events-none disabled:opacity-60 md:text-base ${className}`}
    >
      {isSubmitting ? (
        <>
          <Loader2 aria-hidden="true" className="h-5 w-5 animate-spin" />
          {t('form.sending')}
        </>
      ) : (
        <>
          {t('form.submit')}
          <Send aria-hidden="true" className="h-4 w-4" />
        </>
      )}
    </button>
  )
}
