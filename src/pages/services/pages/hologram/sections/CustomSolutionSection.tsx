import { useTranslation } from 'react-i18next'
import { ArrowRight, Boxes, Globe, Palette, Target, type LucideIcon } from 'lucide-react'
import { Button } from '@/shared/ui/Button'
import { Section } from '@/shared/ui/Section'
import type { ServiceData } from '@/pages/services/pages/hologram/types'

const ICONS: LucideIcon[] = [Target, Palette, Boxes, Globe]

interface CustomFeature {
  title: string
  desc: string
}

/** Custom-solution pitch: four capabilities and the stated working process. */
export default function CustomSolutionSection({ data }: { data: ServiceData }) {
  const { t } = useTranslation('hologram')
  const { customSolution } = data

  return (
    <Section
      id="custom"
      eyebrow={t('ui.customBadge')}
      title={customSolution.title}
      lead={customSolution.description}
      tone="paper"
    >
      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
        <div>
          <ul className="grid gap-px border border-line bg-line sm:grid-cols-2">
            {(customSolution.features as CustomFeature[]).map((feature, index) => {
              const Icon = ICONS[index] ?? Target
              return (
                <li key={feature.title} className="bg-paper p-4 md:p-5">
                  <Icon aria-hidden="true" className="h-5 w-5 text-gold-deep" />
                  <h3 className="mt-3 text-sm font-medium tracking-tight md:text-base">{feature.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted md:text-sm">{feature.desc}</p>
                </li>
              )
            })}
          </ul>

          <div className="mt-6">
            <Button to="/contact" icon={<ArrowRight aria-hidden="true" className="h-5 w-5" />}>
              {t('ui.customQuote')}
            </Button>
          </div>
        </div>

        <div className="border border-line bg-ink-soft p-5 text-paper md:p-6">
          <div className="flex items-center gap-3 border-b border-sand/30 pb-3">
            <span className="text-[0.625rem] font-medium uppercase tracking-[0.16em] text-sand">
              {t('ui.processCustom')}
            </span>
            <span aria-hidden="true" className="h-px flex-1 bg-sand/30" />
          </div>
          <h3 className="mt-4 text-lg tracking-tight md:text-xl">{t('ui.howWeWork')}</h3>

          <ol className="mt-4">
            {(customSolution.process as string[]).map((step, index) => (
              <li
                key={step}
                className="grid grid-cols-[2rem_1fr] gap-3 border-b border-sand/20 py-3 last:border-0"
              >
                <span className="text-xs tabular-nums text-sand">0{index + 1}</span>
                <span className="text-sm leading-relaxed text-paper/70">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  )
}
