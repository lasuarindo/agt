import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { ArrowRight, Clock } from 'lucide-react'
import { Section } from '@/shared/ui/Section'

interface Step {
  title: string
  desc: string
  duration: string
  highlight?: boolean
}

interface Support {
  title: string
  desc: string
}

/**
 * Implementation process: six ordered stages with their real durations, then
 * the three support services and the total time. Sequence numbers are earned.
 */
export default function ProcessSection() {
  const { t } = useTranslation('services')
  const steps = t('process.steps', { returnObjects: true }) as Step[]
  const support = t('process.support', { returnObjects: true }) as Support[]

  return (
    <Section
      id="process"
      eyebrow={t('process.eyebrow')}
      title={`${t('process.titlePre')} ${t('process.titleHighlight')}`}
      lead={t('process.subtitle')}
      tone="paper"
    >
      <ol className="border-t border-line">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="grid gap-3 border-b border-line py-5 md:grid-cols-[4rem_1fr_9rem] md:items-baseline md:gap-6"
          >
            <span
              className={`text-xs font-medium tabular-nums tracking-[0.18em] ${
                step.highlight ? 'text-gold-deep' : 'text-muted'
              }`}
            >
              0{index + 1}
            </span>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <h3 className="text-lg tracking-tight md:text-xl">{step.title}</h3>
                {step.highlight && (
                  <span className="inline-flex h-5 items-center border border-gold px-1.5 text-[0.625rem] font-medium uppercase tracking-[0.12em] text-gold-deep">
                    {t('process.milestone')}
                  </span>
                )}
              </div>
              <p className="mt-2 max-w-[64ch] text-sm leading-relaxed text-muted">{step.desc}</p>
            </div>

            <span className="text-xs tabular-nums text-muted md:text-right">{step.duration}</span>
          </li>
        ))}
      </ol>

      <div className="mt-10">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-gold-deep">
          {t('process.supportTitle')} {t('process.supportHighlight')}
        </p>
        <p className="mt-2 max-w-[62ch] text-sm text-muted">{t('process.supportSubtitle')}</p>

        <ul className="mt-4 grid gap-px border border-line bg-line md:grid-cols-3">
          {support.map((service) => (
            <li key={service.title} className="bg-paper p-5">
              <h3 className="text-base tracking-tight">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{service.desc}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 flex flex-col gap-4 border border-line bg-cream p-5 sm:flex-row sm:items-center sm:justify-between md:p-6">
        <div className="flex items-start gap-3">
          <Clock aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" />
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-gold-deep">
              {t('process.totalTimeLabel')}
            </p>
            <p className="mt-1 text-sm tabular-nums md:text-base">{t('process.totalTimeValue')}</p>
          </div>
        </div>
        <Link
          to="/contact"
          className="u-step inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-[var(--radius-card)] bg-ink px-6 py-3 text-sm font-medium text-paper hover:bg-gold-deep"
        >
          {t('process.startConsult')}
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </div>
    </Section>
  )
}
