import type { TimelineCategory } from '@/entities/timeline/model'

/**
 * Label untuk setiap kategori timeline.
 * Presentation mapping, kept out of `entities` (avoids cycle; type-only import).
 */
export const TIMELINE_CATEGORY_LABELS: Record<TimelineCategory, string> = {
  milestone: 'Milestone',
  achievement: 'Prestasi',
  partnership: 'Kemitraan',
  expansion: 'Ekspansi',
  technology: 'Teknologi'
}
