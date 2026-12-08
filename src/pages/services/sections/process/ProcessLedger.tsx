import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { ArrowRight, Clock } from 'lucide-react'
import { Section } from '@/shared/ui/Section'
import { getProcessContent, type ProcessVariantProps } from './process-content'

/**
 * Variant A, ledger. Six ordered stages with durations, then the support
 * services and the total time. This is the current shape, kept as the baseline.
 */
export default function ProcessLedger({ id = 'process' }: ProcessVariantProps) {
  const { t } = useTranslation('services')
  const content = getProcessContent(t)

  return (
    <Section id={id} eyebrow={content.eyebrow} title={content.title} lead={content.lead} tone="paper">
      <ol className="border-t border-line">
        {content.steps.map((step, index) => (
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
                    {content.milestone}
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
          {content.supportTitle}
        </p>
        <p className="mt-2 max-w-[62ch] text-sm text-muted">{content.supportSubtitle}</p>

        <ul className="mt-4 grid gap-px border border-line bg-line md:grid-cols-3">
          {content.support.map((service) => (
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
              {content.totalLabel}
            </p>
            <p className="mt-1 text-sm tabular-nums md:text-base">{content.totalValue}</p>
          </div>
        </div>
        <Link
          to="/contact"
          className="u-step inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-[var(--radius-card)] bg-ink px-6 py-3 text-sm font-medium text-paper hover:bg-gold-deep"
        >
          {content.startConsult}
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </div>
    </Section>
  )
}
