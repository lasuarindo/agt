import { useTranslation } from 'react-i18next'
import { CheckCircle2 } from 'lucide-react'
import { Section } from '@/shared/ui/Section'
import type { ServiceData } from '@/pages/services/pages/hologram/types'

/**
 * Hologram overview: the narrative column plus the highlight ledger. Paragraphs
 * and highlights both map from `overview`.
 */
export default function OverviewSection({ data }: { data: ServiceData }) {
  const { t } = useTranslation('hologram')
  const { overview } = data

  return (
    <Section
      id="overview"
      eyebrow={t('ui.overviewLabel')}
      title={overview.title}
      tone="paper"
    >
      <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
        <div className="max-w-[68ch] space-y-4 text-base leading-relaxed text-muted md:text-lg">
          {(overview.description as string[]).map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="self-start border border-line bg-cream p-5 md:p-6">
          <h3 className="border-b border-line pb-3 text-xs font-medium uppercase tracking-[0.16em] text-gold-deep">
            {t('ui.highlightsTitle')}
          </h3>
          <ul className="mt-3 space-y-2.5">
            {(overview.highlights as string[]).map((highlight) => (
              <li key={highlight} className="flex items-start gap-2 text-sm leading-relaxed text-ink">
                <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
                {highlight}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
