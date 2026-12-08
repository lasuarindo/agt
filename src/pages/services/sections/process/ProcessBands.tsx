import { useTranslation } from 'react-i18next'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { Section } from '@/shared/ui/Section'
import { getProcessContent, type ProcessVariantProps } from './process-content'

/**
 * Variant D, bands. Each stage is a full-bleed band with a large tabular number;
 * milestone bands take the cream ground. The summary closes the sequence.
 */
export default function ProcessBands({ id = 'process' }: ProcessVariantProps) {
  const { t } = useTranslation('services')
  const content = getProcessContent(t)

  return (
    <Section id={id} eyebrow={content.eyebrow} title={content.title} lead={content.lead} tone="paper">
      <ol className="border-t border-line">
        {content.steps.map((step, index) => (
          <li
            key={step.title}
            className={`-mx-4 grid gap-4 border-b border-line px-4 py-8 md:-mx-8 md:grid-cols-[7rem_1fr_9rem] md:items-baseline md:gap-8 md:px-8 md:py-10 ${
              step.highlight ? 'bg-cream' : ''
            }`}
          >
            <span
              aria-hidden="true"
              className="text-4xl font-normal leading-none tracking-[-0.03em] tabular-nums text-gold-deep md:text-5xl"
            >
              0{index + 1}
            </span>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <h3 className="text-xl tracking-tight md:text-2xl">{step.title}</h3>
                {step.highlight && (
                  <span className="inline-flex h-5 items-center border border-gold px-1.5 text-[0.625rem] font-medium uppercase tracking-[0.12em] text-gold-deep">
                    {content.milestone}
                  </span>
                )}
              </div>
              <p className="mt-2 max-w-[64ch] text-sm leading-relaxed text-muted md:text-base">
                {step.desc}
              </p>
            </div>

            <span className="text-xs tabular-nums text-muted md:text-right">{step.duration}</span>
          </li>
        ))}
      </ol>

      <div className="mt-10 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="text-[0.625rem] font-medium uppercase tracking-[0.16em] text-gold-deep">
            {content.supportTitle}
          </p>
          <p className="mt-1 max-w-[62ch] text-sm text-muted">{content.supportSubtitle}</p>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm">
            {content.support.map((service) => (
              <li key={service.title} className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="h-1 w-1 bg-gold" />
                {service.title}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-3 border-t border-line pt-5 md:items-end md:border-t-0 md:pt-0">
          <p className="text-sm">
            <span className="mr-2 text-[0.625rem] font-medium uppercase tracking-[0.14em] text-muted">
              {content.totalLabel}
            </span>
            <span className="tabular-nums">{content.totalValue}</span>
          </p>
          <Link
            to="/contact"
            className="u-step inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-card)] bg-ink px-6 py-3 text-sm font-medium text-paper hover:bg-gold-deep"
          >
            {content.startConsult}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </Section>
  )
}
