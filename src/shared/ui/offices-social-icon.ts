import { Send, Share2, type LucideIcon } from 'lucide-react'
import type { SocialPlatform } from '@/entities/offices/model'

// Icon mapping untuk setiap platform.
//
// Presentation mapping kept out of `entities`. Brand icons are not used;
// `lucide-react` ships no brand glyphs, so known platforms map to neutral
// icons and unknown platforms fall back to `Share2`.
const iconMap: Record<string, LucideIcon> = {
  whatsapp: Send,
  instagram: Share2,
  facebook: Share2,
  twitter: Share2,
  tiktok: Share2,
  youtube: Share2,
  telegram: Send
}

export const getSocialIcon = (platform: SocialPlatform): LucideIcon =>
  iconMap[platform] ?? Share2
