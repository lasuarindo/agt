import { createElement, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { getTimelineData, type TimelineItem } from '@/entities/timeline'
import { getTimelineIcon } from '@/shared/ui/timeline-icons'
import { TIMELINE_CATEGORY_LABELS } from '@/shared/ui/timeline-labels'
import { Section } from '@/shared/ui/Section'

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

function groupByYear(items: TimelineItem[]): [string, TimelineItem[]][] {
  const groups = new Map<string, TimelineItem[]>()
  for (const item of items) {
    const list = groups.get(item.year)
    if (list) list.push(item)
    else groups.set(item.year, [item])
  }
  return [...groups.entries()].sort(([a], [b]) => a.localeCompare(b))
}

function groupByQuarter(items: TimelineItem[]): [string, TimelineItem[]][] {
  const groups = new Map<string, TimelineItem[]>()
  for (const item of items) {
    const key = item.quarter ?? '—'
    const list = groups.get(key)
    if (list) list.push(item)
    else groups.set(key, [item])
  }
  return [...groups.entries()].sort(([a], [b]) => a.localeCompare(b))
}

/**
 * `/about` section 03 `timeline` (paper). One idea: eight events.
 *
 * Reading-first rework: the horizontal rail carries unique years only, the
 * active year lists its events with the quarter in the row, and one event can
 * open a native `<dialog>` with the full record. No filters, no timer, no
 * auto-advance; everything stays in the DOM. Data and labels come from
 * `getTimelineData` + `about.timeline.*`; nothing is invented.
 */
export default function TimelineSection({ items: providedItems }: { items?: TimelineItem[] }) {
  const { t } = useTranslation('about')
  const items = providedItems ?? getTimelineData(t)
  const grouped = groupByYear(items)
  const [activeYear, setActiveYear] = useState(grouped[grouped.length - 1]?.[0] ?? '')
  const [detail, setDetail] = useState<TimelineItem | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const railRef = useRef<HTMLDivElement>(null)
  const [lineWidth, setLineWidth] = useState(0)

  const yearIndex = grouped.findIndex(([year]) => year === activeYear)
  const activeItems = grouped[yearIndex]?.[1] ?? []
  const quarterGroups = groupByQuarter(activeItems)

  const goYear = (index: number) => {
    const next = Math.max(0, Math.min(grouped.length - 1, index))
    const target = grouped[next]
    if (target) setActiveYear(target[0])
  }

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (detail && !dialog.open) dialog.showModal()
    if (!detail && dialog.open) dialog.close()
  }, [detail])

  useEffect(() => {
    const rail = railRef.current
    const button = rail?.querySelector<HTMLButtonElement>(`[data-year="${activeYear}"]`)
    if (!rail || !button) return
    const left = button.offsetLeft - rail.clientWidth / 2 + button.clientWidth / 2
    rail.scrollTo({ left: Math.max(0, left), behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }, [activeYear])

  useEffect(() => {
    const rail = railRef.current
    if (!rail) return

    const measure = () => {
      const buttons = rail.querySelectorAll<HTMLButtonElement>('[data-year]')
      const last = buttons[buttons.length - 1]
      setLineWidth(last ? last.offsetLeft + 4 : 0)
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(rail)
    return () => observer.disconnect()
  }, [grouped.length])

  const categoryLabel = (item: TimelineItem) =>
    item.category
      ? t(`timeline.categories.${item.category}`, { defaultValue: TIMELINE_CATEGORY_LABELS[item.category] })
      : '—'

  return (
    <Section
      id="timeline"
      rule="short"
      eyebrow={t('timeline.eyebrow')}
      title={`${t('timeline.titlePre')} ${t('timeline.titleHighlight')}`}
      lead={t('timeline.subtitle')}
      tone="paper"
    >
      <div
        ref={railRef}
        role="group"
        aria-label={`${t('timeline.titlePre')} ${t('timeline.titleHighlight')}`}
        className="ag-no-scrollbar relative flex gap-6 overflow-x-auto pt-6 md:gap-8"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-3 h-px bg-line"
          style={{ width: lineWidth }}
        />

        {grouped.map(([year, yearItems]) => {
          const isActive = year === activeYear
          return (
            <button
              key={year}
              type="button"
              data-year={year}
              aria-pressed={isActive}
              onClick={() => setActiveYear(year)}
              className={`relative flex min-w-[7.5rem] flex-1 flex-col items-start gap-1 pb-4 text-left transition-colors duration-200 ${
                isActive ? 'text-gold-deep' : 'text-muted hover:text-gold-deep'
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute -top-4 left-0 h-2 w-2 rounded-full border transition-colors duration-200 ${
                  isActive ? 'border-gold-deep bg-gold-deep' : 'border-line bg-paper'
                }`}
              />
              <span className="text-2xl font-normal tabular-nums tracking-tight md:text-3xl">{year}</span>
              <span className="mt-2 text-[0.625rem] font-medium uppercase tracking-[0.16em]">
                {yearItems.length} {t('timeline.entries')}
              </span>
            </button>
          )
        })}
      </div>

      <div className="mt-8 flex items-end justify-between gap-6 border-b border-line pb-4">
        <h3 className="text-3xl font-normal tabular-nums tracking-tight md:text-4xl">{activeYear}</h3>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => goYear(yearIndex - 1)}
            aria-label={t('timeline.prev')}
            disabled={yearIndex <= 0}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-paper text-ink transition-colors hover:border-gold hover:bg-cream disabled:pointer-events-none disabled:opacity-40"
          >
            <ChevronLeft aria-hidden="true" className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => goYear(yearIndex + 1)}
            aria-label={t('timeline.next')}
            disabled={yearIndex >= grouped.length - 1}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-paper text-ink transition-colors hover:border-gold hover:bg-cream disabled:pointer-events-none disabled:opacity-40"
          >
            <ChevronRight aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
      </div>

      <ol>
        {quarterGroups.map(([quarter, quarterItems]) => (
          <li
            key={quarter}
            className="grid gap-2 border-b border-line py-5 md:grid-cols-[4rem_1fr] md:items-start md:gap-6"
          >
            <span className="text-xs font-medium uppercase tracking-[0.16em] text-gold-deep tabular-nums">
              {quarter}
            </span>

            <ol className="space-y-5">
              {quarterItems.map((item) => (
                <li
                  key={`${item.year}-${item.quarter ?? ''}-${item.title}`}
                  className="grid gap-2 md:grid-cols-[1fr_auto] md:items-start md:gap-6"
                >
                  <div className="min-w-0">
                    <div className="flex items-start gap-3">
                      {createElement(item.icon ?? getTimelineIcon(item.category), {
                        'aria-hidden': 'true',
                        className: 'mt-0.5 h-4 w-4 shrink-0 text-gold-deep',
                      })}
                      <div className="min-w-0">
                        <h4 className="flex flex-wrap items-center gap-2 text-lg font-normal tracking-tight">
                          {item.title}
                          {item.highlight && (
                            <span className="text-[0.625rem] font-medium uppercase tracking-[0.12em] text-gold-deep">
                              {t('timeline.milestone')}
                            </span>
                          )}
                        </h4>
                        <p className="mt-1 max-w-[62ch] text-sm leading-relaxed text-muted">{item.desc}</p>
                        {item.tags && item.tags.length > 0 && (
                          <ul className="mt-2 flex flex-wrap gap-2">
                            {item.tags.map((tag) => (
                              <li
                                key={tag}
                                className="border border-line px-2 py-0.5 text-[0.625rem] font-medium uppercase tracking-[0.1em] text-muted"
                              >
                                {tag}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setDetail(item)}
                    className="u-underline min-h-11 justify-self-start text-xs font-medium text-gold-deep md:justify-self-end"
                  >
                    {t('timeline.openDetail')}
                  </button>
                </li>
              ))}
            </ol>
          </li>
        ))}
      </ol>

      <dialog
        ref={dialogRef}
        aria-labelledby="timeline-detail-title"
        onClose={() => setDetail(null)}
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close()
        }}
        className="m-auto w-[min(42rem,calc(100vw-2rem))] max-w-[calc(100vw-2rem)] border border-line bg-paper p-0 text-ink backdrop:bg-ink/40"
      >
        {detail && (
          <div className="p-6 md:p-8">
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-gold-deep tabular-nums">
                  {detail.year}
                  {detail.quarter ? ` · ${detail.quarter}` : ''}
                </p>
                <h3 id="timeline-detail-title" className="mt-2 text-2xl font-normal tracking-tight">
                  {detail.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label={t('timeline.closeDetail')}
                className="flex h-11 w-11 shrink-0 items-center justify-center border border-line text-ink transition-colors hover:border-gold hover:bg-cream"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">{detail.desc}</p>

            <dl className="mt-6 border-t border-line">
              <div className="grid gap-1 border-b border-line py-3 sm:grid-cols-[9rem_1fr] sm:gap-4">
                <dt className="text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-gold-deep">
                  {t('timeline.detailCategory')}
                </dt>
                <dd className="text-sm text-muted">{categoryLabel(detail)}</dd>
              </div>
              <div className="grid gap-1 border-b border-line py-3 sm:grid-cols-[9rem_1fr] sm:gap-4">
                <dt className="text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-gold-deep">
                  {t('timeline.detailMilestone')}
                </dt>
                <dd className="text-sm text-muted">{detail.highlight ? t('timeline.milestone') : '—'}</dd>
              </div>
              <div className="grid gap-1 border-b border-line py-3 sm:grid-cols-[9rem_1fr] sm:gap-4">
                <dt className="text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-gold-deep">
                  {t('timeline.detailTags')}
                </dt>
                <dd className="text-sm text-muted">
                  {detail.tags && detail.tags.length > 0 ? detail.tags.join(', ') : '—'}
                </dd>
              </div>
            </dl>
          </div>
        )}
      </dialog>
    </Section>
  )
}
