export * from './model'
export * from './source'
export * from './repository'
export * from './adapter'

import { timelineData } from './source'
import type { TimelineCategory, TimelineFilter, TimelineItem, TimelineYear } from './model'
import * as model from './model'

// Presentation mapping lives in `src/shared/ui`; compatible re-exports (avoids cycle; type-only).
export { TIMELINE_CATEGORY_LABELS } from '@/shared/ui/timeline-labels'
export { TIMELINE_CATEGORY_COLORS } from '@/shared/ui/timeline-colors'

/**
 * Back-compatible original arity at `@/entities/timeline`, bound to RAW
 * `timelineData` (NOT translated `getTimelineData(t)` output).
 * Pure source-first variants are re-exported as `...In` via `export *`.
 * Raw vs translated: `getTimelineData(t)` / `getHighlightedMilestones(t)` apply i18n;
 * these helpers operate on raw `source`. `formatTimelineLabel(item)` unchanged.
 */
export const filterTimeline = (filter: TimelineFilter): TimelineItem[] =>
  model.filterTimelineIn(timelineData, filter)

export const getTimelineByYear = (year: TimelineYear | string): TimelineItem[] =>
  model.getTimelineByYearIn(timelineData, year)

export const getTimelineByCategory = (category: TimelineCategory): TimelineItem[] =>
  model.getTimelineByCategoryIn(timelineData, category)

export const getUniqueYears = (): string[] =>
  model.getUniqueYearsIn(timelineData)

export const getUsedCategories = (): TimelineCategory[] =>
  model.getUsedCategoriesIn(timelineData)

export const getTimelineStats = (): model.TimelineStats =>
  model.getTimelineStatsIn(timelineData)

export const groupTimelineByYear = (): Record<string, TimelineItem[]> =>
  model.groupTimelineByYearIn(timelineData)

export const groupTimelineByCategory = (): Record<TimelineCategory, TimelineItem[]> =>
  model.groupTimelineByCategoryIn(timelineData)

export const getNextTimelineItem = (currentIndex: number): TimelineItem | null =>
  model.getNextTimelineItemIn(timelineData, currentIndex)

export const getPreviousTimelineItem = (currentIndex: number): TimelineItem | null =>
  model.getPreviousTimelineItemIn(timelineData, currentIndex)

// ============================================================================
// USAGE EXAMPLES (LEGACY, PRESERVED VERBATIM — do not delete)
// ============================================================================

/*
// Contoh penggunaan di component React:

import { 
  getTimelineData, 
  getHighlightedMilestones, 
  getTimelineStats,
  filterTimeline,
  formatTimelineLabel,
  TIMELINE_CATEGORY_LABELS,
  TIMELINE_CATEGORY_COLORS
} from './timelineData'

function TimelineComponent() {
  const allTimeline = getTimelineData()
  const milestones = getHighlightedMilestones()
  const stats = getTimelineStats()
  
  // Filter example
  const techEvents = filterTimeline({ category: 'technology' })
  const year2017Events = filterTimeline({ year: '2017' })
  
  return (
    <div>
      <p>Total Events: {stats.totalEvents}</p>
      <p>Years Active: {stats.yearsActive}</p>
      
      {allTimeline.map((item, idx) => (
        <div key={idx}>
          <h3>{formatTimelineLabel(item)}</h3>
          <h4>{item.title}</h4>
          <p>{item.desc}</p>
          
          {item.category && (
            <span className={`${TIMELINE_CATEGORY_COLORS[item.category].bg} ${TIMELINE_CATEGORY_COLORS[item.category].text}`}>
              {TIMELINE_CATEGORY_LABELS[item.category]}
            </span>
          )}
          
          {item.tags?.map((tag, tagIdx) => (
            <span key={tagIdx}>{tag}</span>
          ))}
        </div>
      ))}
    </div>
  )
}
*/
