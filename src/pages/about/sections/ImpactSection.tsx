import { AlertTriangle, BadgeCheck, Building2, Calendar, Database, Shield, type LucideIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Reveal } from '@/shared/ui/Reveal'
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
      rule="short"
      eyebrow={t('impact.eyebrow')}
      title={`${t('impact.titlePre')} ${t('impact.titleHighlight')}`}
      lead={t('impact.subtitle')}
      tone="cream"
    >
      <Reveal>
        <dl className="grid grid-cols-1 gap-px bg-line sm:grid-cols-2 md:grid-cols-3">
        {FACTS.map((fact) => {
          const Icon = fact.icon
          return (
            <div key={fact.labelKey} className="flex flex-col bg-cream p-5 transition-colors duration-300 hover:bg-paper md:p-6">
              <dt className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-muted">
                <Icon aria-hidden="true" className="h-4 w-4 shrink-0 text-gold-deep" />
                {t(fact.labelKey)}
              </dt>
              <dd className="mt-4 text-4xl font-normal tracking-tight tabular-nums text-ink md:text-5xl">{fact.value}</dd>
              <dd className="mt-2 text-xs leading-relaxed text-muted md:text-sm">{t(fact.descKey)}</dd>
            </div>
          )
        })}
        </dl>
      </Reveal>
    </Section>
  )
}
