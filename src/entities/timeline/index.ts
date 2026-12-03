export * from './model'
export * from './source'
export * from './repository'
export * from './adapter'

// Presentation mapping lives in `src/shared/ui`; compatible re-exports (avoids cycle; type-only).
export { TIMELINE_CATEGORY_LABELS } from '@/shared/ui/timeline-labels'
export { TIMELINE_CATEGORY_COLORS } from '@/shared/ui/timeline-colors'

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
