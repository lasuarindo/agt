import { useTranslation } from 'react-i18next'
import { Section } from '@/shared/ui/Section'

interface Step {
  title: string
  desc: string
  detail: string
  duration: string
}

/**
 * Four-step verification flow on the dark band. A numbered sequence, so the
 * numbers earn their place; each step keeps its stated duration.
 */
export default function VerificationFlowSection() {
  const { t } = useTranslation('technology')
  const steps = t('verification.steps', { returnObjects: true }) as Step[]

  return (
    <Section
      id="verification"
      eyebrow={t('verification.eyebrow')}
      title={`${t('verification.titlePre')} ${t('verification.titleHighlight')}`}
      lead={t('verification.subtitle')}
      tone="ink-soft"
    >
      <ol className="grid gap-px border border-sand/30 bg-sand/30 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <li key={step.title} className="flex flex-col bg-ink-soft p-5">
            <div className="flex items-baseline justify-between gap-3 border-b border-sand/30 pb-3">
              <span className="text-2xl font-normal tabular-nums tracking-tight text-sand">
                0{index + 1}
              </span>
              <span className="text-[0.625rem] font-medium uppercase tracking-[0.14em] text-sand/80">
                {step.duration}
              </span>
            </div>
            <h3 className="mt-4 text-lg tracking-tight text-paper">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-paper/70">{step.desc}</p>
            <p className="mt-4 border-t border-sand/20 pt-3 text-xs leading-relaxed text-paper/70">
              {step.detail}
            </p>
          </li>
        ))}
      </ol>

      <div className="mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-t border-sand/30 pt-4">
        <span className="text-[0.625rem] font-medium uppercase tracking-[0.16em] text-sand">
          {t('verification.totalLabel')}
        </span>
        <span className="text-xl font-normal tabular-nums tracking-tight text-paper">
          {t('verification.totalValue')}
        </span>
      </div>
    </Section>
  )
}
