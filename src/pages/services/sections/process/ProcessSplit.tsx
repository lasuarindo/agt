import { useTranslation } from 'react-i18next'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/shared/ui/Button'
import { Section } from '@/shared/ui/Section'
import { getProcessContent, type ProcessVariantProps } from './process-content'

/**
 * Variant B, split. The six stages tile in two columns; the summary (total time,
 * action, support) stays in a sticky side rail on desktop.
 */
export default function ProcessSplit({ id = 'process' }: ProcessVariantProps) {
  const { t } = useTranslation('services')
  const content = getProcessContent(t)

  return (
    <Section id={id} eyebrow={content.eyebrow} title={content.title} lead={content.lead} tone="paper">
      <div className="grid gap-8 lg:grid-cols-[1fr_20rem] lg:gap-12">
        <ol className="grid gap-px border border-line bg-line md:grid-cols-2">
          {content.steps.map((step, index) => (
            <li key={step.title} className="flex flex-col bg-paper p-5">
              <div className="flex items-baseline justify-between gap-3 border-b border-line pb-3">
                <span className="text-xs font-medium tabular-nums tracking-[0.18em] text-gold-deep">
                  0{index + 1}
                </span>
                <span className="text-xs tabular-nums text-muted">{step.duration}</span>
              </div>

              <h3 className="mt-4 text-lg tracking-tight">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.desc}</p>

              {step.highlight && (
                <span className="mt-3 inline-flex h-5 w-fit items-center border border-gold px-1.5 text-[0.625rem] font-medium uppercase tracking-[0.12em] text-gold-deep">
                  {content.milestone}
                </span>
              )}
            </li>
          ))}
        </ol>

        <aside className="self-start border border-line bg-cream p-5 lg:sticky lg:top-20">
          <p className="text-[0.625rem] font-medium uppercase tracking-[0.16em] text-gold-deep">
            {content.totalLabel}
          </p>
          <p className="mt-2 text-2xl font-normal tabular-nums tracking-tight">{content.totalValue}</p>

          <div className="mt-5">
            <Button
              to="/contact"
              className="w-full justify-center"
              icon={<ArrowRight aria-hidden="true" className="h-4 w-4" />}
            >
              {content.startConsult}
            </Button>
          </div>

          <div className="mt-8 border-t border-line pt-4">
            <p className="text-[0.625rem] font-medium uppercase tracking-[0.16em] text-gold-deep">
              {content.supportTitle}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-muted">{content.supportSubtitle}</p>

            <ul className="mt-3">
              {content.support.map((service) => (
                <li key={service.title} className="border-t border-line py-3 first:border-t-0 first:pt-0">
                  <p className="text-sm font-medium tracking-tight">{service.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">{service.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </Section>
  )
}
