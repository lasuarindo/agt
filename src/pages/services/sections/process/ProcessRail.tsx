import { useTranslation } from 'react-i18next'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/shared/ui/Button'
import { Section } from '@/shared/ui/Section'
import { getProcessContent, type ProcessVariantProps } from './process-content'

/**
 * Variant C, rail. The stages hang from one hairline with diamond nodes, like a
 * journey; the summary and support sit beside the rail.
 */
export default function ProcessRail({ id = 'process' }: ProcessVariantProps) {
  const { t } = useTranslation('services')
  const content = getProcessContent(t)

  return (
    <Section id={id} eyebrow={content.eyebrow} title={content.title} lead={content.lead} tone="cream">
      <div className="grid gap-10 lg:grid-cols-[1fr_18rem] lg:gap-16">
        <ol className="border-l border-line pl-6 md:pl-10">
          {content.steps.map((step, index) => (
            <li key={step.title} className="relative pb-10 last:pb-0">
              <span
                aria-hidden="true"
                className={`absolute top-1.5 h-2 w-2 rotate-45 border md:top-2 ${
                  step.highlight ? 'border-gold bg-gold' : 'border-gold bg-cream'
                } -left-[calc(1.5rem+4px)] md:-left-[calc(2.5rem+4px)]`}
              />

              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className="text-xs font-medium tabular-nums tracking-[0.18em] text-gold-deep">
                  0{index + 1}
                </span>
                <span className="text-xs tabular-nums text-muted">{step.duration}</span>
                {step.highlight && (
                  <span className="inline-flex h-5 items-center border border-gold px-1.5 text-[0.625rem] font-medium uppercase tracking-[0.12em] text-gold-deep">
                    {content.milestone}
                  </span>
                )}
              </div>

              <h3 className="mt-2 text-xl tracking-tight md:text-2xl">{step.title}</h3>
              <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-muted">{step.desc}</p>
            </li>
          ))}
        </ol>

        <aside className="self-start border-t border-line pt-4 lg:sticky lg:top-20">
          <p className="text-[0.625rem] font-medium uppercase tracking-[0.16em] text-gold-deep">
            {content.totalLabel}
          </p>
          <p className="mt-2 text-xl font-normal tabular-nums tracking-tight">{content.totalValue}</p>

          <div className="mt-4">
            <Button to="/contact" icon={<ArrowRight aria-hidden="true" className="h-4 w-4" />}>
              {content.startConsult}
            </Button>
          </div>

          <p className="mt-8 text-[0.625rem] font-medium uppercase tracking-[0.16em] text-gold-deep">
            {content.supportTitle}
          </p>
          <ul className="mt-1">
            {content.support.map((service) => (
              <li key={service.title} className="border-b border-line py-3">
                <p className="text-sm tracking-tight">{service.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted">{service.desc}</p>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </Section>
  )
}
