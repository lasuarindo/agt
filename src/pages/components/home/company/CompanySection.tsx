import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { getHighlightedMilestones } from '@/entities/timeline'
import { Section } from '@/shared/ui/Section'
import { getTimelineIcon } from '@/shared/ui/timeline-icons'

/** Three real milestones replace the mission/vision pair; the full story stays on /about. */
export default function CompanySection() {
  const { t } = useTranslation('home')
  const milestones = getHighlightedMilestones(t).slice(0, 3)

  return (
    <Section
      id="company"
      eyebrow={t('aboutSection.eyebrow')}
      index="03"
      title={`${t('aboutSection.titleTop')} ${t('aboutSection.titleHighlight')}`}
    >
      <ol className="border-t border-line">
        {milestones.map((milestone) => {
          const Icon = milestone.icon ?? getTimelineIcon(milestone.category)

          return (
            <li
              key={`${milestone.year}-${milestone.title}`}
              className="grid grid-cols-[1fr_auto] items-start gap-4 border-b border-line py-5 md:gap-6"
            >
              <div className="flex items-start gap-4">
                <Icon aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-gold-deep" />
                <div>
                  <p className="text-lg font-normal leading-snug tracking-tight md:text-xl">
                    {milestone.year} · {milestone.title}
                  </p>
                  <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-muted md:text-base">
                    {milestone.desc}
                  </p>
                </div>
              </div>
              <span aria-hidden="true" className="mt-3 h-px w-8 bg-gold" />
            </li>
          )
        })}
      </ol>

      <Link to="/about" className="u-underline mt-10 inline-flex min-h-11 items-center text-sm font-medium text-gold-deep">
        {t('heroVariants.section.ctaSecondary')}
      </Link>
    </Section>
  )
}
