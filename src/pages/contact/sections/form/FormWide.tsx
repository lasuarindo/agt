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
import { useContactForm } from './use-contact-form'
import { MESSAGE_MAX, SUBJECT_MAX } from './limits'

/**
 * Variant F, wide. A three-column field grid keeps the form short, and the
 * action sits on a cream footer band instead of a side rail.
 */
export default function FormWide({ id = 'contact-form-f' }: { id?: string }) {
  const { t } = useTranslation('contact')
  const { formData, isSubmitting, submitStatus, handleChange, setField, handleSubmit, clearStatus } = useContactForm()
  const responseTimes = t('form.response', { returnObjects: true }) as { label: string; time: string }[]
  const guarantees = t('form.guarantee', { returnObjects: true }) as string[]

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
      <form onSubmit={handleSubmit} className="border border-line bg-paper">
        <div className="p-5 md:p-8">
          <FormStatus status={submitStatus} onDismiss={clearStatus} />

          <CategoryPicker value={formData.category} onChange={(value) => setField('category', value)} />

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <TextField
              id="name"
              label={t('form.nameLabel')}
              required
              value={formData.name}
              onChange={handleChange}
              placeholder={t('form.namePlaceholder')}
              autoComplete="name"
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
            />
            <TextField
              id="company"
              label={t('form.companyLabel')}
              value={formData.company}
              onChange={handleChange}
              placeholder={t('form.companyPlaceholder')}
              autoComplete="organization"
            />
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <TextField
              id="phone"
              type="tel"
              label={t('form.phoneLabel')}
              value={formData.phone}
              onChange={handleChange}
              placeholder={t('form.phonePlaceholder')}
              autoComplete="tel"
            />
            <div className="md:col-span-2">
              <TextField
                id="subject"
                label={t('form.subjectLabel')}
                value={formData.subject}
                onChange={handleChange}
                placeholder={t('form.subjectPlaceholder')}
                maxLength={SUBJECT_MAX}
              />
            </div>
          </div>

          <div className="mt-4">
            <TextAreaField
              id="message"
              label={t('form.messageLabel')}
              required
              value={formData.message}
              onChange={handleChange}
              placeholder={t('form.messagePlaceholder')}
              maxLength={MESSAGE_MAX}
              hint={t('form.charCountLimit', { n: formData.message.length, max: MESSAGE_MAX })}
            />
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-line bg-cream px-5 py-4 md:flex-row md:items-center md:justify-between md:px-8">
          <div className="max-w-[52ch]">
            <PrivacyNote />
          </div>
          <SubmitButton isSubmitting={isSubmitting} className="shrink-0" />
        </div>
      </form>

      <div className="mt-6 grid gap-px border border-line bg-line sm:grid-cols-2">
        <div className="bg-paper p-5">
          <p className="text-[0.625rem] font-medium uppercase tracking-[0.16em] text-gold-deep">
            {t('form.responseTitle')}
          </p>
          <dl className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm">
            {responseTimes.map((item) => (
              <div key={item.label} className="inline-flex items-baseline gap-2">
                <dt className="text-muted">{item.label}</dt>
                <dd className="tabular-nums">{item.time}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="bg-paper p-5">
          <p className="text-[0.625rem] font-medium uppercase tracking-[0.16em] text-gold-deep">
            {t('form.guaranteeTitle')}
          </p>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
            {guarantees.map((item) => (
              <li key={item} className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="h-1 w-1 shrink-0 bg-gold" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
