import type { ClientCategory } from '@/entities/clients/model'

/** Tailwind background-color mapping, kept out of `entities`. */
export const getClientBgColor = (category?: ClientCategory): string => {
  const map: Record<ClientCategory, string> = {
    'fnb': 'bg-orange-50',
    'vaporize': 'bg-violet-50',
    'fashion': 'bg-pink-50',
    'beauty': 'bg-rose-50',
    'tech': 'bg-blue-50',
    'health': 'bg-emerald-50',
    'lifestyle': 'bg-amber-50',
    'automotive': 'bg-slate-50',
    'education': 'bg-cyan-50',
    'merchandise': 'bg-yellow-50',
    'custom': 'bg-gray-50'
  }
  return map[category || 'custom'] || 'bg-gray-50'
}

/** Tailwind text-color mapping, kept out of `entities`. */
export const getClientTextColor = (category?: ClientCategory): string => {
  const map: Record<ClientCategory, string> = {
    'fnb': 'text-orange-700',
    'vaporize': 'text-violet-700',
    'fashion': 'text-pink-700',
    'beauty': 'text-rose-700',
    'tech': 'text-blue-700',
    'health': 'text-emerald-700',
    'lifestyle': 'text-amber-700',
    'automotive': 'text-slate-700',
    'education': 'text-cyan-700',
    'merchandise': 'text-yellow-700',
    'custom': 'text-gray-700'
  }
  return map[category || 'custom'] || 'text-gray-700'
}

/** Tailwind border-color mapping, kept out of `entities`. */
export const getClientBorderColor = (category?: ClientCategory): string => {
  const map: Record<ClientCategory, string> = {
    'fnb': 'border-orange-200',
    'vaporize': 'border-violet-200',
    'fashion': 'border-pink-200',
    'beauty': 'border-rose-200',
    'tech': 'border-blue-200',
    'health': 'border-emerald-200',
    'lifestyle': 'border-amber-200',
    'automotive': 'border-slate-200',
    'education': 'border-cyan-200',
    'merchandise': 'border-yellow-200',
    'custom': 'border-gray-200'
  }
  return map[category || 'custom'] || 'border-gray-200'
}

/** Tailwind ring-color mapping, kept out of `entities`. */
export const getClientRingColor = (category?: ClientCategory): string => {
  const map: Record<ClientCategory, string> = {
    'fnb': 'ring-orange-500',
    'vaporize': 'ring-violet-500',
    'fashion': 'ring-pink-500',
    'beauty': 'ring-rose-500',
    'tech': 'ring-blue-500',
    'health': 'ring-emerald-500',
    'lifestyle': 'ring-amber-500',
    'automotive': 'ring-slate-500',
    'education': 'ring-cyan-500',
    'merchandise': 'ring-yellow-500',
    'custom': 'ring-gray-500'
  }
  return map[category || 'custom'] || 'ring-gray-500'
}
