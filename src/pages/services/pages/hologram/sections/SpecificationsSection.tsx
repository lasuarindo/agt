import { useTranslation } from 'react-i18next'
import { Section } from '@/shared/ui/Section'
import type { ServiceData } from '@/pages/services/pages/hologram/types'

interface Spec {
  label: string
  value: string
}

/**
 * Technical specifications as a two-column ledger: label left, value right,
 * tabular numerals. Rows come straight from `specifications.items`.
 */
export default function SpecificationsSection({ data }: { data: ServiceData }) {
  const { t } = useTranslation('hologram')
  const { specifications } = data

  return (
    <Section
      id="specifications"
      eyebrow={t('ui.specsEyebrow')}
      title={specifications.title}
      tone="paper"
    >
      <dl className="grid border-t border-line md:grid-cols-2 md:gap-x-10">
        {(specifications.items as Spec[]).map((spec) => (
          <div
            key={spec.label}
            className="flex items-baseline justify-between gap-4 border-b border-line py-3"
          >
            <dt className="text-sm text-muted">{spec.label}</dt>
            <dd className="text-right text-sm font-medium tabular-nums">{spec.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
