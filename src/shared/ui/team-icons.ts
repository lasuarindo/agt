import { Mail, Globe, type LucideIcon } from 'lucide-react'
import type { SocialLink } from '@/entities/team/model'

/** Presentation mapping, kept out of `entities`. */
export const getSocialIcon = (platform: SocialLink['platform']): LucideIcon => {
  const map: Record<SocialLink['platform'], LucideIcon> = {
    email: Mail,
    website: Globe,
  }
  return map[platform] || Globe
}
