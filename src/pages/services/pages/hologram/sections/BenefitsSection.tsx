import { useTranslation } from 'react-i18next'
import { Eye, Globe, Shield, Target, TrendingUp, Users, type LucideIcon } from 'lucide-react'
import { Section } from '@/shared/ui/Section'
import type { ServiceData } from '@/pages/services/pages/hologram/types'

const ICONS: LucideIcon[] = [Shield, Users, TrendingUp, Eye, Globe, Target]

interface Benefit {
  title: string
  description: string
}

/** Six brand benefits in one hairline grid; the icon is the only code mapping. */
export default function BenefitsSection({ data }: { data: ServiceData }) {
  const { t } = useTranslation('hologram')
  const { benefits } = data

  return (
    <Section
      id="benefits"
      eyebrow={t('ui.benefitsEyebrow')}
      title={benefits.title}
      tone="cream"
    >
      <ul className="grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
        {(benefits.items as Benefit[]).map((benefit, index) => {
          const Icon = ICONS[index] ?? Shield
          return (
            <li key={benefit.title} className="bg-paper p-5">
              <Icon aria-hidden="true" className="h-5 w-5 text-gold-deep" />
              <h3 className="mt-4 text-base tracking-tight md:text-lg">{benefit.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{benefit.description}</p>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
