import type { SupporterCategory } from '@/entities/supporters/model'

// ============================================================================
// HELPER - Icon Styling per Category
// Presentation mapping lives here; not re-exported from `@/entities/supporters`.
// ============================================================================
export const getSupporterIconStyle = (category?: SupporterCategory): { bg: string; color: string } => {
  const map: Record<SupporterCategory, { bg: string; color: string }> = {
    technology: { bg: 'bg-blue-100', color: 'text-blue-600' },
    incubator: { bg: 'bg-purple-100', color: 'text-purple-600' },
    accelerator: { bg: 'bg-amber-100', color: 'text-amber-600' },
    government: { bg: 'bg-red-100', color: 'text-red-600' },
    enterprise: { bg: 'bg-emerald-100', color: 'text-emerald-600' },
    investment: { bg: 'bg-indigo-100', color: 'text-indigo-600' },
    media: { bg: 'bg-rose-100', color: 'text-rose-600' },
    custom: { bg: 'bg-gray-100', color: 'text-gray-600' }
  }
  return map[category || 'custom'] || { bg: 'bg-gray-100', color: 'text-gray-600' }
}
