import { useTranslation } from 'react-i18next'
import { Section } from '@/shared/ui/Section'
import type { ServiceData } from '@/pages/services/pages/hologram/types'

interface Industry {
  name: string
  description: string
  examples: string[]
}

/**
 * Fit by industry: four records, each with its example tags. The list is the
 * data; no category is added or dropped in the markup.
 */
export default function UseCasesSection({ data }: { data: ServiceData }) {
  const { t } = useTranslation('hologram')
  const { useCases } = data

  return (
    <Section
      id="use-cases"
      eyebrow={t('ui.industriesEyebrow')}
      title={useCases.title}
      lead={useCases.description}
      tone="paper"
    >
      <ul className="grid gap-px border border-line bg-line md:grid-cols-2">
        {(useCases.industries as Industry[]).map((industry, index) => (
          <li key={industry.name} className="bg-paper p-5 md:p-6">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-lg tracking-tight md:text-xl">{industry.name}</h3>
              <span className="text-xs font-medium tabular-nums tracking-[0.18em] text-gold-deep">
                0{index + 1}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted">{industry.description}</p>
            <ul className="mt-4 flex flex-wrap gap-2 border-t border-line pt-3">
              {industry.examples.map((example) => (
                <li
                  key={example}
                  className="inline-flex items-center border border-line px-2 py-1 text-xs text-muted"
                >
                  {example}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  )
}
