import type { InvestorType } from '@/entities/investors/model'

/** Tailwind gradient mapping, kept out of `entities`. */
export const getInvestorGradient = (type?: InvestorType): string => {
  const map: Record<InvestorType, string> = {
    'venture-capital': 'from-blue-500 to-blue-700',
    'angel': 'from-purple-500 to-pink-500',
    'corporate': 'from-emerald-500 to-emerald-700',
    'government': 'from-red-500 to-red-700',
    'strategic': 'from-[#C5A059] to-[#8C6F3D]',
    'family-office': 'from-indigo-500 to-indigo-700',
    'custom': 'from-gray-500 to-gray-700'
  }
  return map[type || 'custom'] || 'from-gray-500 to-gray-700'
}
