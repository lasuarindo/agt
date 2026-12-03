import { BadgeCheck, Globe, Handshake, Rocket, Trophy, Zap, Circle, type LucideIcon } from 'lucide-react'
import type { TimelineCategory } from '@/entities/timeline/model'

/** Timeline icon mapping, kept out of `entities`. Falls back to `Circle`. */
export const getTimelineIcon = (category?: TimelineCategory): LucideIcon => {
  const map: Record<TimelineCategory, LucideIcon> = {
    milestone: Rocket,
    achievement: Trophy,
    partnership: Handshake,
    expansion: Globe,
    technology: Zap,
  }
  return (category && map[category]) || BadgeCheck || Circle
}
