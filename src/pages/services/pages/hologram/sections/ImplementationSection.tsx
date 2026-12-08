import { useTranslation } from 'react-i18next'
import { Section } from '@/shared/ui/Section'
import type { ServiceData } from '@/pages/services/pages/hologram/types'

interface Step {
  num: string
  title: string
  description: string
  duration: string
}

/**
 * Implementation flow on the dark band: six ordered stages, each with its
 * stated duration. Sequence numbers come from the data.
 */
export default function ImplementationSection({ data }: { data: ServiceData }) {
  const { t } = useTranslation('hologram')
  const { implementation } = data

  return (
    <Section
      id="implementation"
      eyebrow={t('ui.implementationEyebrow')}
      title={implementation.title}
      lead={implementation.description}
      tone="ink-soft"
    >
      <ol className="border-t border-sand/30">
        {(implementation.steps as Step[]).map((step) => (
          <li
            key={step.num}
            className="grid gap-3 border-b border-sand/30 py-5 md:grid-cols-[4rem_1fr_8rem] md:items-baseline md:gap-6"
          >
            <span className="text-xl font-normal tabular-nums tracking-tight text-sand">{step.num}</span>
            <div className="min-w-0">
              <h3 className="text-lg tracking-tight text-paper md:text-xl">{step.title}</h3>
              <p className="mt-2 max-w-[64ch] text-sm leading-relaxed text-paper/70">
                {step.description}
              </p>
            </div>
            <span className="text-xs tabular-nums text-sand/80 md:text-right">{step.duration}</span>
          </li>
        ))}
      </ol>
    </Section>
  )
}
