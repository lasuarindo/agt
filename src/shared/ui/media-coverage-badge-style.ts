import type { CoverageCategory } from '@/entities/media-coverage/model'

/** Badge style mapping, kept out of `entities`; not re-exported from `@/entities/media-coverage`. */
export const getCoverageBadgeStyle = (category?: CoverageCategory): string => {
  const map: Record<CoverageCategory, string> = {
    'news': 'bg-blue-100 text-blue-700 border-blue-200',
    'interview': 'bg-purple-100 text-purple-700 border-purple-200',
    'podcast': 'bg-rose-100 text-rose-700 border-rose-200',
    'video': 'bg-red-100 text-red-700 border-red-200',
    'press-release': 'bg-emerald-100 text-emerald-700 border-emerald-200',
    'award': 'bg-[#E8D09E]/30 text-[#8C6F3D] border-[#E8D09E]/40',
    'magazine': 'bg-indigo-100 text-indigo-700 border-indigo-200',
    'other': 'bg-gray-100 text-gray-700 border-gray-200'
  }
  return map[category || 'other'] || ''
}
