import type { LucideIcon } from 'lucide-react'

// ============================================================================
// TYPES
// ============================================================================
export type SupporterCategory =
  | 'technology'     // Technology partner
  | 'incubator'      // Business incubator
  | 'accelerator'    // Startup accelerator
  | 'government'     // Government support
  | 'enterprise'     // Enterprise client
  | 'investment'     // Investor
  | 'media'          // Media partner
  | 'custom'         // Custom category

export type Contribution = {
  /** Compatibility-only hint; rendering maps icons in `shared/ui`, not an entity rule.
   * No lucide value is injected by entity `source`. */
  icon?: LucideIcon
  title: string
  description?: string
}

export type Supporter = {
  id: string
  name: string
  tagline: string
  initial: string
  gradient: string
  logo?: string
  category?: SupporterCategory
  since?: string
  description?: string
  contributions?: Contribution[]
  accentBorder?: string
  iconBg?: string
  iconColor?: string
  website?: string
  featured?: boolean
}

// ============================================================================
// HELPER - Category Label
// ============================================================================
export const getSupporterCategoryLabel = (category?: SupporterCategory): string => {
  const map: Record<SupporterCategory, string> = {
    technology: 'Technology Partner',
    incubator: 'Business Incubator',
    accelerator: 'Startup Accelerator',
    government: 'Government Support',
    enterprise: 'Enterprise Partner',
    investment: 'Investor',
    media: 'Media Partner',
    custom: 'Partner'
  }
  return map[category || 'custom'] || 'Partner'
}

// ============================================================================
// HELPER - Utility Functions
// ============================================================================

/**
 * Filter supporters by category
 */
export const filterSupportersByCategory = (
  supporters: Supporter[],
  category: SupporterCategory
): Supporter[] => {
  return supporters.filter(s => s.category === category)
}

/**
 * Get featured supporters only
 */
export const getFeaturedSupporters = (supporters: Supporter[]): Supporter[] => {
  return supporters.filter(s => s.featured)
}

/**
 * Sort supporters by year (newest first)
 */
export const sortSupportersByYear = (
  supporters: Supporter[],
  order: 'asc' | 'desc' = 'desc'
): Supporter[] => {
  return [...supporters].sort((a, b) => {
    const yearA = parseInt(a.since || '0')
    const yearB = parseInt(b.since || '0')
    return order === 'desc' ? yearB - yearA : yearA - yearB
  })
}

/**
 * Get unique categories from supporters
 */
export const getUniqueSupporterCategories = (supporters: Supporter[]): SupporterCategory[] => {
  return [...new Set(supporters.map(s => s.category || 'custom'))] as SupporterCategory[]
}
