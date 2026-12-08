import { useTranslation } from 'react-i18next'
import { Database, QrCode, ShieldAlert, Sparkles, type LucideIcon } from 'lucide-react'
import { Section } from '@/shared/ui/Section'
import type { ServiceData } from '@/pages/services/pages/hologram/types'

const ICONS: LucideIcon[] = [Sparkles, QrCode, ShieldAlert, Database]

interface Feature {
  title: string
  description: string
  details: string[]
}

/**
 * Four hologram features in a hairline grid. The technical details are part of
 * each feature record, not retyped in JSX.
 */
export default function FeaturesSection({ data }: { data: ServiceData }) {
  const { t } = useTranslation('hologram')
  const { features } = data

  return (
    <Section
      id="features"
      eyebrow={t('ui.featuresEyebrow')}
      title={`${t('ui.featuresTitlePre')} ${t('ui.featuresTitleHighlight')}`}
      lead={t('ui.featuresSubtitle')}
      tone="cream"
    >
      <ul className="grid gap-px border border-line bg-line md:grid-cols-2">
        {(features as Feature[]).map((feature, index) => {
          const Icon = ICONS[index] ?? Sparkles
          return (
            <li key={feature.title} className="flex flex-col bg-paper p-5 md:p-6">
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex h-10 w-10 items-center justify-center border border-line bg-cream text-gold-deep">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <span className="text-xs font-medium tabular-nums tracking-[0.18em] text-gold-deep">
                  0{index + 1}
                </span>
              </div>

              <h3 className="mt-5 text-lg tracking-tight md:text-xl">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{feature.description}</p>

              <ul className="mt-4 border-t border-line pt-3">
                {feature.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-2 py-1 text-xs text-muted">
                    <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 bg-gold" />
                    {detail}
                  </li>
                ))}
              </ul>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
