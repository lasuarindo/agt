import type { SocialPlatform } from '@/entities/offices/model'

// Color mapping untuk setiap platform
export const getSocialColor = (platform: SocialPlatform): string => {
  const colorMap: Record<string, string> = {
    whatsapp: 'bg-emerald-50 text-emerald-600 border-emerald-200 hover:bg-emerald-100',
    instagram: 'bg-pink-50 text-pink-600 border-pink-200 hover:bg-pink-100',
    facebook: 'bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100',
    twitter: 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100',
    tiktok: 'bg-gray-50 text-gray-800 border-gray-200 hover:bg-gray-100',
    youtube: 'bg-red-50 text-red-600 border-red-200 hover:bg-red-100',
    telegram: 'bg-cyan-50 text-cyan-600 border-cyan-200 hover:bg-cyan-100'
  }
  return colorMap[platform] || 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
}
