import { AlertTriangle, BadgeCheck, Building2, Calendar, Database, Shield, type LucideIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Section } from '@/shared/ui/Section'

/**
 * Six `about.impact` facts. Values are the figures already carried by the
 * legacy component (`100M`, `5`, `15x`, `Terpercaya`, `ISO`, `8+`); no new
 * claim is introduced and no counter animates.
 */
const FACTS: { value: string; labelKey: string; descKey: string; icon: LucideIcon }[] = [
  { value: '100M', labelKey: 'impact.impact1Label', descKey: 'impact.impact1Desc', icon: Database },
  { value: '5', labelKey: 'impact.impact2Label', descKey: 'impact.impact2Desc', icon: Shield },
  { value: '15x', labelKey: 'impact.impact3Label', descKey: 'impact.impact3Desc', icon: AlertTriangle },
  { value: 'Terpercaya', labelKey: 'impact.impact4Label', descKey: 'impact.impact4Desc', icon: Building2 },
  { value: 'ISO', labelKey: 'impact.impact5Label', descKey: 'impact.impact5Desc', icon: BadgeCheck },
  { value: '8+', labelKey: 'impact.impact6Label', descKey: 'impact.impact6Desc', icon: Calendar },
]

/**
 * `/about` section 04 `impact` (cream). One idea: numbers that speak.
 * Six facts as a static fact dock; no animated counters. No images.
 */
export default function ImpactSection() {
  const { t } = useTranslation('about')

  return (
    <Section
      id="impact"
      index="04"
      eyebrow={t('impact.eyebrow')}
      title={`${t('impact.titlePre')} ${t('impact.titleHighlight')}`}
      lead={t('impact.subtitle')}
      tone="cream"
    >
      <dl className="grid grid-cols-2 gap-px border border-line bg-line md:grid-cols-3">
        {FACTS.map((fact) => {
          const Icon = fact.icon
          return (
            <div key={fact.labelKey} className="u-lift flex flex-col bg-paper p-5 md:p-6">
              <dt className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-muted">
                <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-cream text-gold-deep">
                  <Icon className="h-4 w-4" />
                </span>
                {t(fact.labelKey)}
              </dt>
              <dd className="mt-4 text-3xl font-normal tracking-tight tabular-nums text-ink md:text-4xl">{fact.value}</dd>
              <dd className="mt-2 text-xs leading-relaxed text-muted md:text-sm">{t(fact.descKey)}</dd>
            </div>
          )
        })}
      </dl>
    </Section>
  )
}
