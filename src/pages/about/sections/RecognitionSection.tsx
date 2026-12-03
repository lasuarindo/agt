import { ArrowRight, BadgeCheck, Shield, Trophy, type LucideIcon } from 'lucide-react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { getAwardsData } from '@/entities/award'
import { getAwardIcon } from '@/shared/ui/award-icons'
import { Section } from '@/shared/ui/Section'

/**
 * `/about` section 07 `recognition` (paper). One idea: recognised by industry.
 * Awards (`getAwardsData`) + certifications (`awards.certifications`) padat in
 * one section — not too empty; NOT split into a separate `certifications`
 * `Section` per `07+` choice; `certifications` is a hairline sub-block. Real
 * `Link` `/about/awards`. No images: relevant icons stand in; nothing invented.
 */
const certificationIcons: LucideIcon[] = [BadgeCheck, Shield]

export default function RecognitionSection() {
  const { t } = useTranslation(['overview', 'awards', 'data/awards'])
  const awards = getAwardsData(t)
  const certifications = t('awards:certifications.items', { returnObjects: true }) as { title: string; desc: string }[]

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

      {/* certifications (padat, hairline sub-blok) */}
      <div className="mt-10 md:mt-12">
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

      <Link
        to="/about/awards"
        className="u-step mt-8 inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-card)] border border-line bg-paper px-5 py-2.5 text-sm font-medium text-ink hover:border-gold hover:bg-cream md:mt-10"
      >
        <Trophy aria-hidden="true" className="h-4 w-4 text-gold-deep" />
        {t('overview:awards.ctaButton')}
        <ArrowRight aria-hidden="true" className="h-4 w-4 text-gold-deep" />
      </Link>
    </Section>
  )
}
