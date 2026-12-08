import { useTranslation } from 'react-i18next'
import { Section } from '@/shared/ui/Section'
import { ContactFields, FormStatus, PrivacyNote, SubmitButton } from './fields'
import { useContactForm } from './use-contact-form'

/**
 * Variant B, focused. One narrow form column, supporting proof moved to a
 * hairline strip below, so nothing competes with the fields.
 */
export default function FormFocus({ id = 'contact-form-b' }: { id?: string }) {
  const { t } = useTranslation('contact')
  const { formData, isSubmitting, submitStatus, handleChange, setField, handleSubmit } = useContactForm()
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
      <div className="max-w-3xl">
        <form onSubmit={handleSubmit} className="border border-line bg-cream p-5 md:p-8">
          <FormStatus status={submitStatus} />

          <div className="space-y-6">
            <ContactFields
              formData={formData}
              handleChange={handleChange}
              setField={setField}
            />
          </div>

          <div className="mt-6 space-y-4 border-t border-line pt-4">
            <PrivacyNote />
            <SubmitButton
              isSubmitting={isSubmitting}
              submitStatus={submitStatus}
              className="w-full"
            />
          </div>
        </form>

        <div className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2">
          <div className="bg-paper p-5">
            <p className="text-[0.625rem] font-medium uppercase tracking-[0.16em] text-gold-deep">
              {t('form.responseTitle')}
            </p>
            <dl className="mt-3 divide-y divide-line text-sm">
              {responseTimes.map((item) => (
                <div key={item.label} className="flex items-baseline justify-between gap-3 py-2">
                  <dt className="text-muted">{item.label}</dt>
                  <dd className="shrink-0 tabular-nums">{item.time}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="bg-paper p-5">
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
        </div>
      </div>
    </Section>
  )
}
