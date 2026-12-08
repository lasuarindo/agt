import type { TimelineCategory } from '@/entities/timeline/model'

/**
 * Warna untuk setiap kategori timeline.
 * Presentation mapping, kept out of `entities` (avoids cycle; type-only import).
 *
 * Kept kompatibel: `expansion` uses purple. DESIGN no-violet pending.
 */
export const TIMELINE_CATEGORY_COLORS: Record<TimelineCategory, { bg: string; text: string; border: string }> = {
  milestone: { bg: 'bg-amber-100', text: 'text-amber-700', border: 'border-amber-200' },
  achievement: { bg: 'bg-emerald-100', text: 'text-emerald-700', border: 'border-emerald-200' },
  partnership: { bg: 'bg-blue-100', text: 'text-blue-700', border: 'border-blue-200' },
  expansion: { bg: 'bg-purple-100', text: 'text-purple-700', border: 'border-purple-200' },
  technology: { bg: 'bg-rose-100', text: 'text-rose-700', border: 'border-rose-200' }
}
