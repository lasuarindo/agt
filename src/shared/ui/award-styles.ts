import type { AwardCategory } from '@/entities/award/model'

// ============================================================================
// HELPER - Gradient per Kategori
// ============================================================================
// Tailwind gradient mapping, kept out of `entities`.
export const getAwardGradient = (category?: AwardCategory): string => {
  const map: Record<AwardCategory, string> = {
    startup: 'from-amber-400 to-amber-600',
    certification: 'from-blue-500 to-blue-700',
    achievement: 'from-[#C5A059] to-[#8C6F3D]',
    partnership: 'from-emerald-500 to-emerald-700',
    innovation: 'from-purple-500 to-purple-700',
    recognition: 'from-rose-500 to-rose-700',
    custom: 'from-gray-500 to-gray-700'
  }
  return map[category || 'custom'] || ''
}

// ============================================================================
// HELPER - Badge Style per Kategori
// ============================================================================
export const getAwardBadgeStyle = (category?: AwardCategory): string => {
  const map: Record<AwardCategory, string> = {
    startup: 'bg-amber-100 text-amber-700 border-amber-200',
    certification: 'bg-blue-100 text-blue-700 border-blue-200',
    achievement: 'bg-[#E8D09E]/30 text-[#8C6F3D] border-[#E8D09E]/40',
    partnership: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    innovation: 'bg-purple-100 text-purple-700 border-purple-200',
    recognition: 'bg-rose-100 text-rose-700 border-rose-200',
    custom: 'bg-gray-100 text-gray-700 border-gray-200'
  }
  return map[category || 'custom'] || ''
}
