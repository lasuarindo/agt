import type { ClientCategory } from '@/entities/clients/model'

/** Tailwind badge-style mapping, kept out of `entities`. */
export const getClientBadgeStyle = (category?: ClientCategory): string => {
  const map: Record<ClientCategory, string> = {
    'fnb': 'bg-orange-100 text-orange-700 border-orange-200',
    'vaporize': 'bg-violet-100 text-violet-700 border-violet-200',
    'fashion': 'bg-pink-100 text-pink-700 border-pink-200',
    'beauty': 'bg-rose-100 text-rose-700 border-rose-200',
    'tech': 'bg-blue-100 text-blue-700 border-blue-200',
    'health': 'bg-emerald-100 text-emerald-700 border-emerald-200',
    'lifestyle': 'bg-amber-100 text-amber-700 border-amber-200',
    'automotive': 'bg-slate-100 text-slate-700 border-slate-200',
    'education': 'bg-cyan-100 text-cyan-700 border-cyan-200',
    'merchandise': 'bg-yellow-100 text-yellow-700 border-yellow-200',
    'custom': 'bg-gray-100 text-gray-700 border-gray-200'
  }
  return map[category || 'custom'] || 'bg-gray-100 text-gray-700 border-gray-200'
}
