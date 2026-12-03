import { Newspaper } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { getDisplayTitle, getMediaCoverageData, type MediaCoverage } from '@/entities/media-coverage'
import { getCoverageIcon } from '@/shared/ui/media-coverage-icons'
import { Section } from '@/shared/ui/Section'

function coverageYear(coverage: MediaCoverage): string {
  return coverage.year ?? coverage.date?.split('-')[0] ?? ''
}

/**
 * `/about` section 09 `media-coverage` (paper). One idea: covered by media. Own
 * section. `getMediaCoverageData` + `overview:media`. Relevant icon stands in
 * for outlet logo; `outletLogo` slot documented; no images rendered; nothing
 * invented. `coverage.url` external link when present; 44px; keyboard.
 */
export default function MediaCoverageSection() {
  const { t } = useTranslation(['overview', 'data/media-coverage'])
  const media = getMediaCoverageData(t)

  return (
    <Section
      id="media-coverage"
      index="09"
      eyebrow={t('overview:media.eyebrow')}
      title={t('overview:media.title')}
      lead={t('overview:media.footer', { n: new Set(media.map((m) => m.outlet)).size })}
      tone="paper"
      screens={2}
    >
      <div className="mb-4 flex items-center gap-3">
        <Newspaper aria-hidden="true" className="h-4 w-4 text-gold-deep" />
        <span className="text-xs font-medium uppercase tracking-[0.18em] text-gold-deep">{t('overview:media.eyebrow')}</span>
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
      </div>

      <ul className="grid gap-3 sm:grid-cols-2 md:gap-4">
        {media.map((coverage) => {
          const Icon = coverage.icon ?? getCoverageIcon(coverage.category)
          const title = getDisplayTitle(coverage)
          const year = coverageYear(coverage)
          const body = (
            <>
              <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line bg-cream text-gold-deep">
                <Icon className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-medium uppercase tracking-[0.12em] text-muted">{coverage.outlet}{year ? ` · ${year}` : ''}</span>
                <span className="mt-0.5 block text-sm leading-relaxed text-ink">{title}</span>
              </span>
            </>
          )
          return (
            <li key={coverage.id} className="u-lift rounded-[var(--radius-card)] border border-line bg-paper p-4">
              {coverage.url ? (
                <a href={coverage.url} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-start gap-3 hover:text-gold-deep">{body}</a>
              ) : (
                <span className="flex items-start gap-3">{body}</span>
              )}
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
