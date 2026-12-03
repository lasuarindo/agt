import type { SupporterCategory } from '@/entities/supporters/model'

// ============================================================================
// HELPER - Accent Border per Category
// Presentation mapping lives here; not re-exported from `@/entities/supporters`.
// ============================================================================
export const getSupporterAccentBorder = (category?: SupporterCategory): string => {
  const map: Record<SupporterCategory, string> = {
    technology: 'border-blue-200',
    incubator: 'border-purple-200',
    accelerator: 'border-amber-200',
    government: 'border-red-200',
    enterprise: 'border-emerald-200',
    investment: 'border-indigo-200',
    media: 'border-rose-200',
    custom: 'border-gray-200'
  }
  return map[category || 'custom'] || 'border-gray-200'
}
