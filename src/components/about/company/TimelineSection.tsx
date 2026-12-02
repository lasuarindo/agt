import { useTranslation } from 'react-i18next'
import { getHighlightedMilestones, getTimelineData, type TimelineItem } from '@/data/timeline'
import { Section } from '@/ui/Section'
import { ScrollRail } from '@/ui/ScrollRail'

function groupByYear(items: TimelineItem[]): [string, TimelineItem[]][] {
  const groups = new Map<string, TimelineItem[]>()
  for (const item of items) {
    const list = groups.get(item.year)
    if (list) list.push(item)
    else groups.set(item.year, [item])
  }
  return [...groups.entries()].sort(([a], [b]) => a.localeCompare(b))
}

function timeLabel(item: TimelineItem): string {
  return item.quarter ? `${item.year} ${item.quarter}` : item.year
}

/**
 * `/about` section 03 `timeline` (paper). One idea: nine events, six highlights.
 * One h2. Tier B manual scroll rail (ADR 0008) for `getHighlightedMilestones(t)`
 * + full event list grouped by year below; no filters; `screens={2}`.
 *
 * Photo slot (per event, none exists yet): icon placeholders; a real photograph
 * per event would sit in the card once supplied. See ADR 0010.
 */
export default function TimelineSection() {
  const { t } = useTranslation('about')
  const timeline = getTimelineData(t)
  const highlights = getHighlightedMilestones(t)
  const grouped = groupByYear(timeline)

  return (
    <Section
      id="timeline"
      index="03"
      eyebrow={t('timeline.eyebrow')}
      title={`${t('timeline.titlePre')} ${t('timeline.titleHighlight')}`}
      lead={t('timeline.subtitle')}
      tone="paper"
      screens={2}
    >
      <ScrollRail
        ariaLabel={t('timeline.titlePre') + ' ' + t('timeline.titleHighlight')}
        prevLabel={t('timeline.prev')}
        nextLabel={t('timeline.next')}
      >
        {highlights.map((item) => {
          const Icon = item.icon
          return (
            <li
              key={`rail-${item.year}-${item.quarter ?? ''}-${item.title}`}
              className="min-w-0 shrink-0 snap-start rounded-[var(--radius-card)] border border-line bg-paper p-5 md:p-6 min-[769px]:w-[calc(50%-0.5rem)]"
            >
              <div className="flex items-start gap-3">
                <Icon aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-gold-deep" />
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted tabular-nums">{timeLabel(item)}</p>
                  <p className="mt-1 inline-block rounded-full border border-line px-2 py-0.5 text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-gold-deep">
                    {t('timeline.milestone')}
                  </p>
                  <h3 className="mt-2 text-lg font-normal tracking-tight md:text-xl">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.desc}</p>
                </div>
              </div>
            </li>
          )
        })}
      </ScrollRail>

      <div className="mt-10 md:mt-14">
        <ol className="grid gap-x-8 md:grid-cols-2">
          {grouped.map(([year, items]) => (
            <li key={year} className="mb-8 break-inside-avoid">
              <h3 className="mb-3 border-b border-line pb-2 text-sm font-medium uppercase tracking-[0.18em] text-gold-deep tabular-nums">
                {year}
              </h3>
              <ol className="space-y-4">
                {items.map((item) => {
                  const Icon = item.icon
                  return (
                    <li key={`list-${item.year}-${item.quarter ?? ''}-${item.title}`} className="flex items-start gap-3">
                      <Icon aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-gold" />
                      <div className="min-w-0">
                        <p className="text-sm font-medium tracking-tight">
                          {timeLabel(item)} · {item.title}
                          {item.highlight && (
                            <span className="ml-2 text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-gold-deep">
                              {t('timeline.milestone')}
                            </span>
                          )}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-muted">{item.desc}</p>
                      </div>
                    </li>
                  )
                })}
              </ol>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
