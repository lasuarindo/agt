import type { ClientCategory } from '@/entities/clients/model'

/** Tailwind gradient mapping, kept out of `entities`. */
export const getClientGradient = (category?: ClientCategory): string => {
  const map: Record<ClientCategory, string> = {
    'fnb': 'from-orange-500 to-red-600',
    'vaporize': 'from-violet-500 to-purple-600',
    'fashion': 'from-pink-500 to-purple-600',
    'beauty': 'from-rose-400 to-pink-500',
    'tech': 'from-blue-500 to-indigo-600',
    'health': 'from-emerald-500 to-teal-600',
    'lifestyle': 'from-amber-500 to-orange-600',
    'automotive': 'from-slate-600 to-gray-800',
    'education': 'from-cyan-500 to-blue-600',
    'merchandise': 'from-yellow-500 to-amber-600',
    'custom': 'from-gray-500 to-gray-700'
  }
  return map[category || 'custom'] || 'from-gray-500 to-gray-700'
}
