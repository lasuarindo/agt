import type { TeamRole } from '@/entities/team/model'

/** Tailwind gradient mapping, kept out of `entities`. */
export const getTeamGradient = (category?: TeamRole): string => {
  const map: Record<TeamRole, string> = {
    'c-level': 'from-[#C5A059] to-[#8C6F3D]',
    'director': 'from-blue-500 to-blue-700',
    'head': 'from-purple-500 to-purple-700',
    'manager': 'from-emerald-500 to-emerald-700',
    'lead': 'from-rose-500 to-rose-700',
    'specialist': 'from-indigo-500 to-indigo-700',
    'custom': 'from-gray-500 to-gray-700',
  }
  return map[category || 'custom'] || 'from-gray-500 to-gray-700'
}
