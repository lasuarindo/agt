import { BadgeCheck, Calendar, Shield, Star, TrendingUp, Trophy } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { getAwardsData, sortAwardsByYear } from '@/entities/award'
import { getAwardIcon } from '@/shared/ui/award-icons'
import { Button } from '@/shared/ui/Button'
import { Section } from '@/shared/ui/Section'

/**
 * `/about/awards` — standalone page (not an anchor), redesigned with
 * `Section`/`Button`/tokens. Richer detail than the `/about` recognition
 * summary: full award list, certifications, stats, no filters, no scroll
 * reveals. `awards` + `overview` i18n + `data/awards`. Icon placeholders;
 * logo slots documented (no images rendered).
 */
export default function AwardsPage() {
  const { t } = useTranslation(['awards', 'overview', 'common', 'data/awards'])

  const awards = sortAwardsByYear(getAwardsData(t))
  const totalAwards = awards.length
  const featuredCount = awards.filter((a) => a.featured).length
  const uniqueYears = new Set(awards.map((a) => a.year)).size
  const firstYear = Math.min(...awards.map((a) => Number.parseInt(a.year, 10)))
  const currentYear = new Date().getFullYear()
  const yearsOfExcellence = currentYear - firstYear + 1

  const statItems = t('awards:stats.items', { returnObjects: true }) as { label: string; desc: string }[]
  const stats = [
    { icon: Trophy, value: `${totalAwards}`, suffix: '+', label: statItems[0].label, desc: statItems[0].desc },
    { icon: Star, value: `${featuredCount}`, suffix: '', label: statItems[1].label, desc: statItems[1].desc },
    { icon: Calendar, value: `${uniqueYears}`, suffix: '+', label: statItems[2].label, desc: statItems[2].desc },
    { icon: TrendingUp, value: `${yearsOfExcellence}`, suffix: '+', label: statItems[3].label, desc: statItems[3].desc },
  ]

  const certifications = t('awards:certifications.items', { returnObjects: true }) as { title: string; desc: string }[]

  return (
    <>
      <section id="awards-hero" aria-labelledby="awards-hero-h" className="flex min-h-[100svh] flex-col justify-center bg-cream text-ink">
        <div className="wrap py-24 md:py-28">
          <p className="mb-8 inline-flex items-center gap-3 rounded-full border border-line bg-paper px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-gold-deep">
            <Trophy aria-hidden="true" className="h-4 w-4" />
            {t('awards:hero.badge')}
          </p>

          <h1 id="awards-hero-h" className="max-w-[24ch] text-4xl font-normal leading-[1.1] tracking-[-0.04em] md:text-6xl">
            {t('awards:hero.titlePre')}{' '}
            <span className="text-gold-deep">{t('awards:hero.titleHighlight')}</span>{' '}
            {t('awards:hero.titlePost')}
          </h1>

          <p className="mt-6 max-w-[62ch] text-base leading-relaxed text-muted md:text-lg">{t('awards:hero.desc')}</p>

          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted">
            <li className="flex items-center gap-2">
              <Trophy aria-hidden="true" className="h-4 w-4 text-gold-deep" />
              <span className="font-medium text-ink">{t('awards:hero.statAwards', { n: totalAwards })}</span>
            </li>
            <li className="flex items-center gap-2">
              <Star aria-hidden="true" className="h-4 w-4 text-gold-deep" />
              <span className="font-medium text-ink">{t('awards:hero.statFeatured', { n: featuredCount })}</span>
            </li>
            <li className="flex items-center gap-2">
              <Calendar aria-hidden="true" className="h-4 w-4 text-gold-deep" />
              <span className="font-medium text-ink">{t('awards:hero.statYears', { n: uniqueYears })}</span>
            </li>
          </ul>
        </div>
      </section>

      <Section id="awards-stats" index="01" eyebrow={t('awards:stats.eyebrow')} title={`${t('awards:stats.titlePre')} ${t('awards:stats.titleHighlight')}`} lead={t('awards:stats.subtitle')} tone="paper">
        <dl className="grid grid-cols-2 gap-px border border-line bg-line md:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <div key={stat.label} className="u-lift bg-paper p-5 md:p-6">
                <Icon aria-hidden="true" className="h-5 w-5 text-gold-deep" />
                <dt className="mt-3 text-xs font-medium uppercase tracking-[0.14em] text-muted">{stat.label}</dt>
                <dd className="mt-1 text-2xl font-normal tracking-tight tabular-nums md:text-3xl">{stat.value}{stat.suffix}</dd>
                <dd className="mt-1 text-xs leading-relaxed text-muted md:text-sm">{stat.desc}</dd>
              </div>
            )
          })}
        </dl>
      </Section>

      <Section id="awards-list" index="02" eyebrow={t('awards:card.featuredAward')} title={t('overview:awards.titlePre') + ' ' + t('overview:awards.titleHighlight')} tone="cream" screens={2}>
        <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
          {awards.map((award) => {
            const Icon = award.icon ?? getAwardIcon(award.category)
            return (
              <li key={award.id} className="u-lift rounded-[var(--radius-card)] border border-line bg-paper p-6">
                <div className="flex items-start gap-3">
                  <Icon aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-gold-deep" />
                  <div className="min-w-0">
                    <p className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-muted tabular-nums">
                      {award.year}
                      {award.category && <span className="rounded-full border border-line px-2 py-0.5 text-gold-deep">{award.category}</span>}
                      {award.featured && <span className="rounded-full border border-line px-2 py-0.5 text-gold-deep">{t('awards:grid.featured')}</span>}
                    </p>
                    <h3 className="mt-1 text-lg font-normal tracking-tight">{award.title}</h3>
                    <p className="mt-1 text-sm font-medium text-gold-deep">{t('awards:card.by')} {award.organizer}</p>
                    {award.description && <p className="mt-2 text-sm leading-relaxed text-muted">{award.description}</p>}
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </Section>

      <Section id="awards-certifications" index="03" eyebrow={t('awards:certifications.eyebrow')} title={`${t('awards:certifications.titlePre')} ${t('awards:certifications.titleHighlight')}`} lead={t('awards:certifications.desc')} tone="paper" screens={2}>
        <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
          {certifications.map((cert, index) => (
            <li key={cert.title} className="u-lift rounded-[var(--radius-card)] border border-line bg-cream p-6">
              {index % 2 === 0 ? <BadgeCheck aria-hidden="true" className="h-5 w-5 text-gold-deep" /> : <Shield aria-hidden="true" className="h-5 w-5 text-gold-deep" />}
              <h3 className="mt-3 text-lg font-normal tracking-tight">{cert.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{cert.desc}</p>
            </li>
          ))}
        </ul>

        <p className="mt-8 rounded-[var(--radius-card)] border border-line bg-paper p-5 text-sm leading-relaxed text-muted">
          <Shield aria-hidden="true" className="mr-2 inline h-4 w-4 text-gold-deep" />
          {t('awards:certifications.licensedTitle')}: {t('awards:certifications.licensedDesc')}
        </p>
      </Section>

      <Section
        id="awards-contact"
        index="04"
        eyebrow={t('common:aboutJoinUs.about.badgeText')}
        title={`${t('common:aboutJoinUs.about.titleLine1')} ${t('common:aboutJoinUs.about.titleLine2')}`}
        lead={t('common:aboutJoinUs.about.description')}
        tone="ink"
      >
        <Button to="/contact" variant="secondary">{t('common:aboutJoinUs.about.primaryCtaText')}</Button>
      </Section>
    </>
  )
}
