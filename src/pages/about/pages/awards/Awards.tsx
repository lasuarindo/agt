import { BadgeCheck, Calendar, Shield, Star, TrendingUp, Trophy } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { getAwardsData, sortAwardsByYear } from '@/entities/award'
import { getAwardIcon } from '@/shared/ui/award-icons'
import { Button } from '@/shared/ui/Button'
import { Section } from '@/shared/ui/Section'

/**
 * `/about/awards` - standalone page (not an anchor), built with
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
      <section id="awards-hero" aria-labelledby="awards-hero-h" className="relative overflow-hidden bg-cream text-ink">
        <div className="wrap py-24 md:py-28">
          <div className="mb-8 flex items-center gap-3">
            <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-gold-deep">
              <Trophy aria-hidden="true" className="h-4 w-4" />
              {t('awards:hero.badge')}
            </span>
            <span aria-hidden="true" className="h-px w-16 bg-line md:w-24" />
          </div>

          <h1 id="awards-hero-h" className="max-w-[24ch] text-4xl font-normal leading-[1.1] tracking-[-0.04em] md:text-6xl">
            {t('awards:hero.titlePre')}{' '}
            <span className="text-gold-deep">{t('awards:hero.titleHighlight')}</span>{' '}
            {t('awards:hero.titlePost')}
          </h1>

          <p className="mt-6 max-w-[62ch] text-base leading-relaxed text-muted md:text-lg">{t('awards:hero.desc')}</p>

          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-4 text-sm text-muted">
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

      <Section
        id="awards-stats"
        rule="short"
        eyebrow={t('awards:stats.eyebrow')}
        title={`${t('awards:stats.titlePre')} ${t('awards:stats.titleHighlight')}`}
        lead={t('awards:stats.subtitle')}
        tone="paper"
      >
        <dl className="grid grid-cols-1 gap-px bg-line sm:grid-cols-2 md:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <div key={stat.label} className="bg-paper p-5 transition-colors duration-300 hover:bg-cream md:p-6">
                <Icon aria-hidden="true" className="h-4 w-4 text-gold-deep" />
                <dt className="mt-3 text-xs font-medium uppercase tracking-[0.14em] text-muted">{stat.label}</dt>
                <dd className="mt-1 text-3xl font-normal tracking-tight tabular-nums md:text-4xl">
                  {stat.value}{stat.suffix}
                </dd>
                <dd className="mt-1 text-xs leading-relaxed text-muted md:text-sm">{stat.desc}</dd>
              </div>
            )
          })}
        </dl>
      </Section>

      <Section
        id="awards-list"
        rule="short"
        eyebrow={t('awards:card.featuredAward')}
        title={`${t('overview:awards.titlePre')} ${t('overview:awards.titleHighlight')}`}
        tone="cream"
      >
        <ul className="border-t border-line">
          {awards.map((award) => {
            const Icon = getAwardIcon(award.category)
            const category = award.category
              ? t(`awards:filter.${award.category}`, { defaultValue: award.category })
              : null

            return (
              <li
                key={award.id}
                className="grid gap-2 border-b border-line py-6 md:grid-cols-[5rem_1fr_auto] md:items-baseline md:gap-6"
              >
                <span className="text-sm font-medium tabular-nums tracking-[0.14em] text-gold-deep">{award.year}</span>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <Icon aria-hidden="true" className="h-4 w-4 shrink-0 text-gold-deep" />
                    <h3 className="text-lg font-normal tracking-tight md:text-xl">{award.title}</h3>
                    {category && (
                      <span className="border border-line px-2 py-0.5 text-[0.625rem] font-medium uppercase tracking-[0.12em] text-muted">
                        {category}
                      </span>
                    )}
                    {award.featured && (
                      <span className="text-[0.625rem] font-medium uppercase tracking-[0.12em] text-gold-deep">
                        {t('awards:grid.featured')}
                      </span>
                    )}
                  </div>
                  {award.description && (
                    <p className="mt-1 max-w-[62ch] text-sm leading-relaxed text-muted">{award.description}</p>
                  )}
                </div>

                <span className="max-w-[16rem] text-sm font-medium text-gold-deep md:text-right">{award.organizer}</span>
              </li>
            )
          })}
        </ul>
      </Section>

      <Section
        id="awards-certifications"
        rule="short"
        eyebrow={t('awards:certifications.eyebrow')}
        title={`${t('awards:certifications.titlePre')} ${t('awards:certifications.titleHighlight')}`}
        lead={t('awards:certifications.desc')}
        tone="paper"
      >
        <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
          {certifications.map((cert, index) => {
            const Icon = index % 2 === 0 ? BadgeCheck : Shield
            return (
              <li key={cert.title} className="flex gap-5 border border-line bg-cream p-5 md:p-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-line bg-paper text-gold-deep">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-lg font-normal tracking-tight">{cert.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{cert.desc}</p>
                </div>
              </li>
            )
          })}
        </ul>

        <p className="mt-6 max-w-[70ch] border-t border-line pt-4 text-sm leading-relaxed text-muted">
          <Shield aria-hidden="true" className="mr-2 inline h-4 w-4 text-gold-deep" />
          {t('awards:certifications.licensedTitle')}: {t('awards:certifications.licensedDesc')}
        </p>
      </Section>

      <Section
        id="awards-contact"
        rule="short"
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
