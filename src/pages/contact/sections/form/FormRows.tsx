import { useTranslation } from 'react-i18next'
import { Section } from '@/shared/ui/Section'
import { ContactFields, FormStatus, PrivacyNote, SubmitButton } from './fields'
import { useContactForm } from './use-contact-form'

/**
 * Variant D, document rows. Label on the left, field on the right, one hairline
 * per row; reads like a printed form rather than a card of inputs.
 */
export default function FormRows({ id = 'contact-form-d' }: { id?: string }) {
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
      tone="cream"
    >
      <div className="grid gap-10 lg:grid-cols-[1fr_20rem] lg:gap-16">
        <form onSubmit={handleSubmit}>
          <FormStatus status={submitStatus} onDismiss={clearStatus} />

          <div className="border-t border-line">
            <ContactFields
              formData={formData}
              handleChange={handleChange}
              setField={setField}
              layout="rows"
            />
          </div>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-[52ch]">
              <PrivacyNote />
            </div>
            <SubmitButton isSubmitting={isSubmitting} className="shrink-0" />
          </div>
        </form>

        <aside className="self-start border border-line bg-paper p-5 lg:sticky lg:top-20">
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
    </Section>
  )
}
