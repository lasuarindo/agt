import {
  TrendingUp,
  Building2,
  Users,
  Globe,
  Target,
  Award,
  type LucideIcon
} from 'lucide-react'
import type { InvestorType } from '@/entities/investors/model'

/** Presentation mapping, kept out of `entities`; `lucide` values live in `shared/ui`. */
export const getInvestorIcon = (type?: InvestorType): LucideIcon => {
  const map: Record<InvestorType, LucideIcon> = {
    'venture-capital': TrendingUp,
    'angel': Users,
    'corporate': Building2,
    'government': Globe,
    'strategic': Target,
    'family-office': Award,
    'custom': TrendingUp
  }
  return map[type || 'custom'] || TrendingUp
}
