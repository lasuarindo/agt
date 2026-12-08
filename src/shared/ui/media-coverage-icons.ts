import { Newspaper, Radio, Tv, Mic2, FileText, Award, Globe, type LucideIcon } from 'lucide-react'
import type { CoverageCategory } from '@/entities/media-coverage/model'

/** Presentation mapping, kept out of `entities`; `lucide` values in `shared/ui`; not re-exported from `@/entities/media-coverage`. */
export const getCoverageIcon = (category?: CoverageCategory): LucideIcon => {
  const map: Record<CoverageCategory, LucideIcon> = {
    'news': Newspaper,
    'interview': Mic2,
    'podcast': Radio,
    'video': Tv,
    'press-release': FileText,
    'award': Award,
    'magazine': FileText,
    'other': Globe
  }
  return map[category || 'other'] || Globe
}
