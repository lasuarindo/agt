import {
  Briefcase,
  Car,
  Coffee,
  GraduationCap,
  Heart,
  Laptop,
  Shirt,
  Sparkles,
  Tags,
  Utensils,
  WavesVertical,
  type LucideIcon
} from 'lucide-react'
import type { ClientCategory } from '@/entities/clients/model'

/** Presentation mapping, kept out of `entities`. */
export const getClientIcon = (category?: ClientCategory): LucideIcon => {
  const map: Record<ClientCategory, LucideIcon> = {
    'fnb': Utensils,
    'vaporize': WavesVertical,
    'fashion': Shirt,
    'beauty': Sparkles,
    'tech': Laptop,
    'health': Heart,
    'lifestyle': Coffee,
    'automotive': Car,
    'education': GraduationCap,
    'merchandise': Tags,
    'custom': Briefcase
  }
  return map[category || 'custom'] || Briefcase
}
