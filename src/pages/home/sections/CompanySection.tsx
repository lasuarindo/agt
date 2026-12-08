import { useRef } from 'react'
import { useInView, useReducedMotion } from 'motion/react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { getHighlightedMilestones, type TimelineItem } from '@/entities/timeline'
import { Section } from '@/shared/ui/Section'
import { Reveal } from '@/shared/ui/Reveal'
import { getTimelineIcon } from '@/shared/ui/timeline-icons'

type YearGroup = { year: string; items: TimelineItem[] }

/** Latest milestones only, newest first, grouped by year; the full list stays on /about. */
export default function CompanySection() {
  const { t } = useTranslation('home')
  const milestones = [...getHighlightedMilestones(t)].reverse().slice(0, 3)
  const threadRef = useRef<HTMLSpanElement>(null)
  const inView = useInView(threadRef, { once: true, margin: '-80px' })
  const reduceMotion = useReducedMotion()

  const groups = milestones.reduce<YearGroup[]>((acc, milestone) => {
    const last = acc[acc.length - 1]
    if (last?.year === milestone.year) {
      last.items.push(milestone)
    } else {
      acc.push({ year: milestone.year, items: [milestone] })
    }
    return acc
  }, [])

  return (
    <Section
      id="company"
      eyebrow={t('aboutSection.eyebrow')}
      title={`${t('aboutSection.titleTop')} ${t('aboutSection.titleHighlight')}`}
    >
      <div className="relative">
        <span
          ref={threadRef}
          aria-hidden="true"
          data-inview={reduceMotion ? undefined : inView ? 'true' : 'false'}
          className="ag-thread absolute bottom-2 left-[4.125rem] top-2 w-px bg-line md:left-32"
        />

        <ol>
          {groups.map((group, groupIndex) => (
            <li
              key={group.year}
              className="grid grid-cols-[3.5rem_1.25rem_1fr] border-b border-line py-6 first:border-t md:grid-cols-[7rem_2rem_1fr]"
            >
              <span className="self-start text-xl font-normal tabular-nums tracking-tight text-gold-deep md:text-3xl">
                {group.year}
              </span>

              <span aria-hidden="true" className="relative">
                <span className="absolute left-1/2 top-2.5 h-2 w-2 -translate-x-1/2 rotate-45 border border-gold bg-cream md:top-3.5" />
              </span>

              <div className="space-y-6">
                {group.items.map((milestone, itemIndex) => {
                  const Icon = milestone.icon ?? getTimelineIcon(milestone.category)

                  return (
                    <Reveal
                      key={`${milestone.year}-${milestone.title}`}
                      delay={(groupIndex + itemIndex) * 0.06}
                    >
                      <div className="flex items-start gap-4">
                        <Icon aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-gold-deep" />
                        <div>
                          <p className="text-lg font-normal leading-snug tracking-tight md:text-xl">
                            {milestone.title}
                          </p>
                          <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-muted md:text-base">
                            {milestone.desc}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  )
                })}
              </div>
            </li>
          ))}
        </ol>
      </div>

      <Link to="/about" className="u-underline mt-10 inline-flex min-h-11 items-center text-sm font-medium text-gold-deep">
        {t('heroVariants.section.ctaSecondary')}
      </Link>
    </Section>
  )
}
