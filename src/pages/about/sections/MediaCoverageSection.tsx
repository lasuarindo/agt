import { ArrowUpRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { getDisplayTitle, getMediaCoverageData, type MediaCoverage } from '@/entities/media-coverage'
import { Section } from '@/shared/ui/Section'

function coverageYear(coverage: MediaCoverage): string {
  return coverage.year ?? coverage.date?.split('-')[0] ?? ''
}

/** Outlet monogram used only when no real outlet logo exists. */
function outletMark(outlet: string): string {
  return outlet
    .split(/\s+/)
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

/**
 * `/about` section `media-coverage` (paper). One idea: covered by media.
 * Press index in two columns: outlet mark, year, outlet, title, outbound arrow.
 * A real `outletLogo` from the data replaces the monogram; nothing is invented.
 */
export default function MediaCoverageSection() {
  const { t } = useTranslation(['overview', 'data/media-coverage'])
  const media = getMediaCoverageData(t)

  return (
    <Section
      id="media-coverage"
      rule="short"
      title={t('overview:media.title')}
      lead={t('overview:media.footer', { n: new Set(media.map((m) => m.outlet)).size })}
      tone="paper"
    >
      <ul className="grid gap-x-10 border-t border-line md:grid-cols-2">
        {media.map((coverage) => {
          const title = getDisplayTitle(coverage)
          const year = coverageYear(coverage)

          const body = (
            <>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden border border-line bg-paper text-[0.625rem] font-medium uppercase tracking-[0.08em] text-gold-deep">
                {coverage.outletLogo ? (
                  <img
                    src={coverage.outletLogo}
                    alt=""
                    decoding="async"
                    className="max-h-6 max-w-6 object-contain"
                  />
                ) : (
                  outletMark(coverage.outlet)
                )}
              </span>

              <span className="min-w-0 flex-1">
                <span className="flex items-baseline gap-3">
                  <span className="text-xs font-medium tabular-nums tracking-[0.14em] text-gold-deep">
                    {year || '—'}
                  </span>
                  <span className="text-[0.625rem] font-medium uppercase tracking-[0.16em] text-muted">
                    {coverage.outlet}
                  </span>
                  {coverage.url && (
                    <ArrowUpRight
                      aria-hidden="true"
                      className="ml-auto h-3.5 w-3.5 shrink-0 text-gold-deep transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  )}
                </span>
                <span className="mt-2 block max-w-[54ch] text-sm leading-relaxed text-ink transition-colors duration-300 group-hover:text-gold-deep">
                  {title}
                </span>
              </span>
            </>
          )

          return (
            <li key={coverage.id} className="border-b border-line">
              {coverage.url ? (
                <a
                  href={coverage.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-11 items-start gap-4 py-5"
                >
                  {body}
                </a>
              ) : (
                <span className="group flex min-h-11 items-start gap-4 py-5">{body}</span>
              )}
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
