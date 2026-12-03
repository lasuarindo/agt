import { Globe } from 'lucide-react'
import { SiWhatsapp, SiInstagram, SiFacebook, SiX, SiTiktok, SiYoutube, SiTelegram } from '@icons-pack/react-simple-icons'
import type { SocialPlatform } from '@/entities/offices/model'

// Icon mapping untuk setiap platform
export const getSocialIcon = (platform: SocialPlatform) => {
  const iconMap: Record<string, React.ComponentType<any>> = {
    whatsapp: SiWhatsapp,
    instagram: SiInstagram,
    facebook: SiFacebook,
    twitter: SiX,
    tiktok: SiTiktok,
    youtube: SiYoutube,
    telegram: SiTelegram
  }
  return iconMap[platform] || Globe
}
