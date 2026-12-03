import { Rocket, BadgeCheck, Trophy, Target, Star, Crown, Award, type LucideIcon } from 'lucide-react'
import type { AwardCategory } from '@/entities/award/model'

// ============================================================================
// HELPER - Icon per Kategori
// ============================================================================
// Presentation mapping, kept out of `entities`.
export const getAwardIcon = (category?: AwardCategory): LucideIcon => {
  const map: Record<AwardCategory, LucideIcon> = {
    startup: Rocket,
    certification: BadgeCheck,
    achievement: Trophy,
    partnership: Target,
    innovation: Star,
    recognition: Crown,
    custom: Award
  }
  return map[category || 'custom'] || Award
}
