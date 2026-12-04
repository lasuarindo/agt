import type { InvestorType } from '@/entities/investors/model'

/** Tailwind gradient mapping, kept out of `entities`. */
const INVESTOR_GRADIENTS_BY_ID: Record<string, string> = {
  'backer-kadin-jabar': 'from-blue-600 to-blue-800',
  'backer-hipmi-jabar': 'from-red-500 to-red-700',
  'backer-ardin-jabar': 'from-emerald-600 to-emerald-800',
}

export const getInvestorGradient = (type?: InvestorType, id?: string): string => {
  if (id && INVESTOR_GRADIENTS_BY_ID[id]) return INVESTOR_GRADIENTS_BY_ID[id]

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
