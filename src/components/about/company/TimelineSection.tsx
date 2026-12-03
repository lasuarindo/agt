import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { getTimelineData, type TimelineItem } from '@/entities/timeline'
import { getTimelineIcon } from '@/shared/ui/timeline-icons'
import { Section } from '@/shared/ui/Section'

function timeLabel(item: TimelineItem): string {
  return item.quarter ? `${item.year} ${item.quarter}` : item.year
}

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

/**
 * `/about` section 03 `timeline` (paper). One idea: eight events. One h2.
 *
 * Layout/density + interactivity mirror `lasuarindo` `AboutTimeline`
 * (`timeline-years` scrollable rail + `timeline-year__dot` + hairline,
 * `timeline-year` `aria-pressed`, `timeline-detail` big-year + title + desc +
 * `timeline-detail__rows`/`timeline-detail__row`, prev/next `step`, one-time
 * scroll to latest, `aria-live`) — **but not embla**; hand-rolled with
 * `scrollTo`/`scrollBy`, no new package. NO invented data; labels reuse
 * `about.timeline.*` + data. `prefers-reduced-motion` → instant; 44px; keyboard.
 *
 * **WAIVER (ADR 0011, user-approved):** for `/about` `03` only, this replaces
 * Tier B `ScrollRail`; `carousel`, `content-hiding`, `active-item`,
 * `auto-advance`/auto-scroll(once) + hard `no-carousel`/`content-hiding` +
 * ADR 0008 are waived. `src/ui/ScrollRail.tsx` remains the single general
 * rail. No timer/loop/auto-advancing; no filters; full event list grouped by
 * year still below. Photo slot (per event, none yet): icon; see ADR 0010.
 */
export default function TimelineSection() {
  const { t } = useTranslation('about')
  const items = getTimelineData(t)
  const grouped = groupByYear(items)
  const [active, setActive] = useState(items.length - 1)
  const railRef = useRef<HTMLDivElement>(null)

  const goTo = (index: number, jump = false) => {
    const clamped = Math.max(0, Math.min(items.length - 1, index))
    setActive(clamped)
    const rail = railRef.current
    const target = rail?.querySelectorAll<HTMLButtonElement>('.timeline-year')[clamped]
    if (rail && target) {
      const left = target.offsetLeft - rail.clientWidth / 2 + target.clientWidth / 2
      rail.scrollTo({ left: Math.max(0, left), behavior: jump || prefersReducedMotion() ? 'auto' : 'smooth' })
    }
  }

  // One-time scroll to the latest event on mount (not auto-advancing; no timer).
  const count = items.length
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setActive(count - 1)
      const rail = railRef.current
      const target = rail?.querySelectorAll<HTMLButtonElement>('.timeline-year')[count - 1]
      if (rail && target) {
        const left = target.offsetLeft - rail.clientWidth / 2 + target.clientWidth / 2
        rail.scrollTo({ left: Math.max(0, left), behavior: 'auto' })
      }
    })
    return () => cancelAnimationFrame(frame)
  }, [count])

  const selected = items[active]
  const SelectedIcon = selected.icon ?? getTimelineIcon(selected.category)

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
      <div className="timeline-interactive">
        <div className="timeline-rail">
          <div
            className="timeline-rail__container timeline-years"
            role="group"
            aria-label={`${t('timeline.titlePre')} ${t('timeline.titleHighlight')}`}
            ref={railRef}
          >
            {items.map((item, index) => {
              const Icon = item.icon ?? getTimelineIcon(item.category)
              return (
                <button
                  key={`year-${item.year}-${item.quarter ?? ''}-${item.title}`}
                  type="button"
                  className="timeline-year"
                  aria-pressed={active === index}
                  onClick={() => goTo(index)}
                >
                  <span className="timeline-year__dot" aria-hidden="true" />
                  <span className="timeline-year__label tabular-nums">{timeLabel(item)}</span>
                  <Icon aria-hidden="true" className="h-4 w-4 text-gold" />
                </button>
              )
            })}
          </div>
        </div>

        <div className="timeline-controls">
          <button type="button" onClick={() => goTo(active - 1)} aria-label={t('timeline.prev')} className="timeline-ctl u-step inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-paper text-ink hover:border-gold hover:bg-cream disabled:pointer-events-none disabled:opacity-40" disabled={active === 0}>
            <ChevronLeft aria-hidden="true" className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => goTo(active + 1)} aria-label={t('timeline.next')} className="timeline-ctl u-step inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-paper text-ink hover:border-gold hover:bg-cream disabled:pointer-events-none disabled:opacity-40" disabled={active === items.length - 1}>
            <ChevronRight aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>

        <div className="timeline-detail" aria-live="polite">
          <span className="timeline-detail__year tabular-nums text-gold-deep">{timeLabel(selected)}</span>
          <div className="flex items-start gap-3">
            <SelectedIcon aria-hidden="true" className="mt-1 h-6 w-6 shrink-0 text-gold-deep" />
            <h3 className="timeline-detail__title">{selected.title}</h3>
          </div>
          <p className="timeline-detail__desc text-muted">{selected.desc}</p>
          <div className="timeline-detail__rows">
            <div className="timeline-detail__row">
              <span>{t('timeline.detailCategory')}</span>
              <p>{selected.category ?? '—'}</p>
            </div>
            <div className="timeline-detail__row">
              <span>{t('timeline.detailMilestone')}</span>
              <p>{selected.highlight ? t('timeline.milestone') : '—'}</p>
            </div>
            <div className="timeline-detail__row">
              <span>{t('timeline.detailTags')}</span>
              <p>{selected.tags && selected.tags.length > 0 ? selected.tags.join(', ') : '—'}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 md:mt-14">
        <ol className="grid gap-x-8 md:grid-cols-2">
          {grouped.map(([year, yearItems]) => (
            <li key={year} className="mb-8 break-inside-avoid">
              <h3 className="mb-3 border-b border-line pb-2 text-sm font-medium uppercase tracking-[0.18em] text-gold-deep tabular-nums">{year}</h3>
              <ol className="space-y-4">
                {yearItems.map((item) => {
                  const Icon = item.icon ?? getTimelineIcon(item.category)
                  return (
                    <li key={`list-${item.year}-${item.quarter ?? ''}-${item.title}`} className="flex items-start gap-3">
                      <Icon aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-gold" />
                      <div className="min-w-0">
                        <p className="text-sm font-medium tracking-tight">
                          {timeLabel(item)} · {item.title}
                          {item.highlight && <span className="ml-2 text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-gold-deep">{t('timeline.milestone')}</span>}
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

      <style>{TIMELINE_CSS}</style>
    </Section>
  )
}

/** Visual format mirroring `lasuarindo` `.timeline-*`, scoped; no new color/font; no gradient/blur. */
const TIMELINE_CSS = `
.timeline-interactive { margin-top: 8px; }
.timeline-rail { position: relative; width: 100%; padding-top: 18px; overflow: hidden; }
.timeline-rail__container { display: flex; gap: 36px; }
.timeline-years { display: flex; position: relative; padding-top: 18px; border-top: 1px solid var(--color-line); overflow-x: auto; padding-bottom: 8px; scroll-snap-type: x proximity; scrollbar-width: thin; }
.timeline-years::before { content: ''; position: absolute; top: -1px; left: 0; right: 0; height: 2px; background: var(--color-line); }
.timeline-year { position: relative; display: flex; flex: 1 1 auto; flex-direction: column; align-items: flex-start; gap: 12px; min-height: 72px; min-width: 132px; padding: 0; border: 0; background: transparent; font-size: 15px; font-weight: 500; color: var(--color-muted); cursor: pointer; text-align: left; scroll-snap-align: start; }
.timeline-year__dot { position: absolute; top: -25px; left: 0; width: 14px; height: 14px; border: 2px solid var(--color-line); border-radius: 50%; background: var(--color-paper); }
.timeline-year:hover { color: var(--color-gold-deep); }
.timeline-year[aria-pressed='true'] { color: var(--color-gold-deep); }
.timeline-year[aria-pressed='true'] .timeline-year__dot { border-color: var(--color-gold-deep); background: var(--color-gold-deep); }
.timeline-controls { display: flex; gap: 8px; margin-top: 12px; }
.timeline-detail { padding-top: 28px; }
.timeline-detail__year { display: block; font-size: clamp(48px, 7vw, 88px); font-weight: 400; line-height: 1; letter-spacing: -0.04em; }
.timeline-detail__title { display: block; margin-top: 12px; font-size: 22px; font-weight: 500; color: var(--color-ink); }
.timeline-detail__desc { display: block; margin-top: 8px; max-width: 62ch; }
.timeline-detail__rows { margin-top: 24px; border-top: 1px solid var(--color-line); }
.timeline-detail__row { display: grid; grid-template-columns: 150px minmax(0, 1fr); gap: 16px; padding: 12px 0; border-bottom: 1px solid var(--color-line); }
.timeline-detail__row span { font-size: 11px; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase; color: var(--color-gold-deep); }
.timeline-detail__row p { margin: 0; font-size: 14px; line-height: 1.6; color: var(--color-muted); }
@media (max-width: 560px) { .timeline-detail__row { grid-template-columns: 1fr; gap: 4px; } .timeline-year { min-width: 84px; font-size: 12px; } }
@media (prefers-reduced-motion: reduce) { .timeline-years { scroll-behavior: auto; } }
`
