import { ArrowRight, BadgeCheck, Shield, Trophy, type LucideIcon } from 'lucide-react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { getAwardCategoryLabel, getAwardsData } from '@/entities/award'
import { getAwardIcon } from '@/shared/ui/award-icons'
import { Reveal } from '@/shared/ui/Reveal'
import { Section } from '@/shared/ui/Section'

const certificationIcons: LucideIcon[] = [BadgeCheck, Shield]

/**
 * `/about` section `recognition` (paper). One idea: recognised by industry.
 * Awards come from `getAwardsData` and certifications from
 * `awards.certifications.items`; both are pure maps, so adding an item in the
 * JSON/source needs no render change here.
 */
export default function RecognitionSection() {
  const { t } = useTranslation(['overview', 'awards', 'data/awards'])
  const awards = getAwardsData(t)
  const certifications = t('awards:certifications.items', { returnObjects: true }) as { title: string; desc: string }[]

  return (
    <Section
      id="recognition"
      rule="short"
      eyebrow={t('overview:awards.badge')}
      title={`${t('overview:awards.titlePre')} ${t('overview:awards.titleHighlight')}`}
      lead={t('overview:awards.subtitle')}
      tone="paper"
    >
      <Reveal>
        <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
          {awards.map((award) => {
            const Icon = getAwardIcon(award.category)
            const category = award.category
              ? t(`awards:filter.${award.category}`, { defaultValue: getAwardCategoryLabel(award.category) })
              : null

            const content = (
              <>
                <span
                  aria-hidden="true"
                  className="absolute -right-3 -top-7 select-none text-[5.5rem] font-normal leading-none tabular-nums text-gold/15 md:text-[7rem]"
                >
                  {award.year}
                </span>

                <div className="relative">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center border border-line bg-cream text-gold-deep">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-medium tabular-nums tracking-[0.14em] text-gold-deep">
                      {award.year}
                    </span>
                    {category && (
                      <span className="border border-line px-2 py-0.5 text-[0.625rem] font-medium uppercase tracking-[0.12em] text-muted">
                        {category}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 text-lg font-normal leading-snug tracking-tight">{award.title}</h3>
                  <p className="mt-1 text-sm font-medium text-gold-deep">{award.organizer}</p>
                  {award.description && (
                    <p className="mt-2 max-w-[56ch] text-sm leading-relaxed text-muted">{award.description}</p>
                  )}
                </div>
              </>
            )

            return (
              <li
                key={award.id ?? `${award.year}-${award.title}`}
                className="group relative overflow-hidden border border-line bg-paper transition-colors duration-300 hover:bg-cream"
              >
                {award.url ? (
                  <a
                    href={award.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-5 md:p-6"
                  >
                    {content}
                  </a>
                ) : (
                  <div className="p-5 md:p-6">{content}</div>
                )}
              </li>
            )
          })}
        </ul>
      </Reveal>

      <div className="mt-12 md:mt-16">
        <div className="mb-6 flex items-center gap-3">
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-gold-deep">
            {t('awards:certifications.eyebrow')}
          </span>
          <span aria-hidden="true" className="h-px w-16 bg-line" />
        </div>

        <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
          {certifications.map((cert, index) => {
            const Icon = certificationIcons[index % certificationIcons.length]
            return (
              <li
                key={cert.title}
                className="group flex gap-5 border border-line bg-cream p-5 transition-colors duration-300 hover:bg-paper md:p-6"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-line bg-paper text-gold-deep">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-lg font-normal tracking-tight">{cert.title}</h3>
                  <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-muted">{cert.desc}</p>
                </div>
              </li>
            )
          })}
        </ul>

        <p className="mt-6 max-w-[70ch] border-t border-line pt-4 text-sm leading-relaxed text-muted">
          {t('awards:certifications.licensedDesc')}
        </p>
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
