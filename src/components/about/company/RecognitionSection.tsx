import { ArrowRight, BadgeCheck, Handshake, Newspaper, Shield, Trophy, type LucideIcon } from 'lucide-react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { getAwardsData } from '@/entities/award'
import { getAwardIcon } from '@/shared/ui/award-icons'
import { getDisplayTitle, getMediaCoverageData, type MediaCoverage } from '@/entities/media-coverage'
import { getCoverageIcon } from '@/shared/ui/media-coverage-icons'
import { getSupportersData } from '@/entities/supporters'
import { getSupporterIcon } from '@/shared/ui/supporters-icons'
import { Section } from '@/shared/ui/Section'

function coverageYear(coverage: MediaCoverage): string {
  return coverage.year ?? coverage.date?.split('-')[0] ?? ''
}

/**
 * `/about` section 07 `recognition` (paper). One idea: recognised by industry.
 * Awards + certifications + supporters + media in one composition; real
 * `Link` to `/about/awards`. No images: relevant icons stand in for logos and
 * photographs (photo slots documented in ADR 0010; nothing invented).
 */
export default function RecognitionSection() {
  const { t } = useTranslation(['overview', 'awards', 'data/awards', 'data/supporters', 'data/media-coverage'])

  const awards = getAwardsData(t)
  const certifications = t('awards:certifications.items', { returnObjects: true }) as { title: string; desc: string }[]
  const supporters = getSupportersData(t)
  const media = getMediaCoverageData(t)

  const certificationIcons: LucideIcon[] = [BadgeCheck, Shield]

  return (
    <Section
      id="recognition"
      index="07"
      eyebrow={t('overview:awards.badge')}
      title={`${t('overview:awards.titlePre')} ${t('overview:awards.titleHighlight')}`}
      lead={t('overview:awards.subtitle')}
      tone="paper"
      screens={2}
    >
      {/* Awards */}
      <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
        {awards.map((award) => {
          const Icon = award.icon ?? getAwardIcon(award.category)
          return (
            <li key={award.id} className="u-lift rounded-[var(--radius-card)] border border-line bg-paper p-5 md:p-6">
              <div className="flex items-start gap-4">
                <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line bg-cream text-gold-deep">
                  <Icon className="h-6 w-6" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted tabular-nums">{award.year}</p>
                  <h3 className="mt-1 text-lg font-normal tracking-tight">{award.title}</h3>
                  <p className="mt-1 text-sm font-medium text-gold-deep">{award.organizer}</p>
                  {award.description && <p className="mt-2 text-sm leading-relaxed text-muted">{award.description}</p>}
                </div>
              </div>
            </li>
          )
        })}
      </ul>

      {/* Certifications */}
      <div className="mt-10 md:mt-14">
        <div className="mb-6 flex items-center gap-3">
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-gold-deep">{t('awards:certifications.eyebrow')}</span>
          <span aria-hidden="true" className="h-px flex-1 bg-line" />
        </div>
        <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
          {certifications.map((cert, index) => {
            const Icon = certificationIcons[index % certificationIcons.length]
            return (
              <li key={cert.title} className="u-lift rounded-[var(--radius-card)] border border-line bg-cream p-5 md:p-6">
                <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-paper text-gold-deep">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-3 text-lg font-normal tracking-tight">{cert.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{cert.desc}</p>
              </li>
            )
          })}
        </ul>
      </div>

      {/* Supporters + media, one quiet band */}
      <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-2 md:gap-10">
        <div className="min-w-0">
          <div className="mb-4 flex items-center gap-3">
            <Handshake aria-hidden="true" className="h-4 w-4 text-gold-deep" />
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-gold-deep">{t('overview:supporters.eyebrow')}</span>
          </div>
          <ul className="space-y-2">
            {supporters.map((supporter) => {
              const Icon = getSupporterIcon(supporter.category)
              return (
                <li key={supporter.id} className="u-lift flex items-start gap-3 rounded-[var(--radius-card)] border border-line bg-paper p-3">
                  <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-cream text-gold-deep">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-medium tracking-tight text-ink">{supporter.name}</span>
                    <span className="mt-0.5 block text-xs font-medium uppercase tracking-[0.12em] text-gold-deep">{supporter.tagline}</span>
                  </span>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="min-w-0">
          <div className="mb-4 flex items-center gap-3">
            <Newspaper aria-hidden="true" className="h-4 w-4 text-gold-deep" />
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-gold-deep">{t('overview:media.eyebrow')}</span>
          </div>
          <ul className="space-y-2">
            {media.map((coverage) => {
              const Icon = coverage.icon ?? getCoverageIcon(coverage.category)
              const title = getDisplayTitle(coverage)
              const year = coverageYear(coverage)
              const body = (
                <>
                  <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-cream text-gold-deep">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-medium uppercase tracking-[0.12em] text-muted">{coverage.outlet}{year ? ` · ${year}` : ''}</span>
                    <span className="mt-0.5 block text-sm leading-relaxed text-ink">{title}</span>
                  </span>
                </>
              )
              return (
                <li key={coverage.id} className="u-lift rounded-[var(--radius-card)] border border-line bg-paper p-3">
                  {coverage.url ? (
                    <a href={coverage.url} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-start gap-3 hover:text-gold-deep">{body}</a>
                  ) : (
                    <span className="flex items-start gap-3">{body}</span>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </div>

      <Link
        to="/about/awards"
        className="u-step mt-10 inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-card)] border border-line bg-paper px-5 py-2.5 text-sm font-medium text-ink hover:border-gold hover:bg-cream md:mt-12"
      >
        <Trophy aria-hidden="true" className="h-4 w-4 text-gold-deep" />
        {t('overview:awards.ctaButton')}
        <ArrowRight aria-hidden="true" className="h-4 w-4 text-gold-deep" />
      </Link>
    </Section>
  )
}
