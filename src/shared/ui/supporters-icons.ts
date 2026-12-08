import { Award, Globe, GraduationCap, Rocket, Server, Shield, Target, Users, type LucideIcon } from 'lucide-react'
import type { SupporterCategory } from '@/entities/supporters/model'

// ============================================================================
// HELPER - Default Icon per Category
// Presentation mapping lives here; not re-exported from `@/entities/supporters`.
// ============================================================================
export const getSupporterIcon = (category?: SupporterCategory): LucideIcon => {
  const map: Record<SupporterCategory, LucideIcon> = {
    technology: Server,
    incubator: GraduationCap,
    accelerator: Rocket,
    government: Shield,
    enterprise: Users,
    investment: Target,
    media: Globe,
    custom: Award
  }
  return map[category || 'custom'] || Award
}
