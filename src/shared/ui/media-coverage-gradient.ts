import type { CoverageCategory } from '@/entities/media-coverage/model'

/** Tailwind gradient mapping, kept out of `entities`; not re-exported from `@/entities/media-coverage`. */
export const getCoverageGradient = (category?: CoverageCategory, id?: string): string => {
  if (id === 'e27') return 'from-gray-700 to-gray-900'

  const map: Record<CoverageCategory, string> = {
    'news': 'from-blue-500 to-blue-700',
    'interview': 'from-purple-500 to-pink-500',
    'podcast': 'from-rose-500 to-rose-700',
    'video': 'from-red-500 to-red-700',
    'press-release': 'from-emerald-500 to-emerald-700',
    'award': 'from-[#C5A059] to-[#8C6F3D]',
    'magazine': 'from-indigo-500 to-indigo-700',
    'other': 'from-gray-500 to-gray-700'
  }
  return map[category || 'other'] || 'from-gray-500 to-gray-700'
}
