import { useTranslation } from 'react-i18next'
import { ShieldCheck } from 'lucide-react'
import { Section } from '@/shared/ui/Section'
import { ContactFields, FormStatus, PrivacyNote, SubmitButton } from './fields'
import { useContactForm } from './use-contact-form'

/**
 * Variant C, dark. The form sits on a paper sheet while the response facts
 * stay on the ink band, so the action and the proof read as two columns.
 */
export default function FormDark({ id = 'contact-form-c' }: { id?: string }) {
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
          {t('form.titleTop')} <span className="text-sand">{t('form.titleHighlight')}</span>
        </>
      }
      lead={t('form.desc')}
      tone="ink-soft"
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_20rem] lg:gap-12">
        <form onSubmit={handleSubmit} className="border border-sand/30 bg-paper p-5 text-ink md:p-8">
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

        <aside className="self-start text-paper lg:sticky lg:top-20">
          <div className="flex items-center gap-2 border-b border-sand/30 pb-3">
            <span aria-hidden="true" className="h-2 w-2 bg-gold" />
            <p className="text-[0.625rem] font-medium uppercase tracking-[0.16em] text-sand">
              {t('form.activeTeam')}
            </p>
          </div>

          <p className="mt-4 text-xl tracking-tight">{t('form.responseTitle')}</p>
          <dl className="mt-3 divide-y divide-sand/30 text-sm">
            {responseTimes.map((item) => (
              <div key={item.label} className="flex items-baseline justify-between gap-3 py-2.5">
                <dt className="text-paper/70">{item.label}</dt>
                <dd className="shrink-0 tabular-nums text-sand">{item.time}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 border-t border-sand/30 pt-4">
            <p className="flex items-center gap-2 text-[0.625rem] font-medium uppercase tracking-[0.16em] text-sand">
              <ShieldCheck aria-hidden="true" className="h-4 w-4" />
              {t('form.guaranteeTitle')}
            </p>
            <ul className="mt-3 space-y-2 text-sm text-paper/70">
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
