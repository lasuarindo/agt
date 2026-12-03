import type { LucideIcon } from 'lucide-react'

// ============================================================================
// TYPES
// ============================================================================
export type AwardCategory =
  | 'startup'       // Kompetisi startup / accelerator
  | 'certification' // certifications resmi
  | 'achievement'   // recognition prestasi
  | 'partnership'   // Kemitraan strategis
  | 'innovation'    // Inovasi teknologi
  | 'recognition'   // Pengakuan industri
  | 'custom'        // Kategori custom

export type Award = {
  id?: string
  year: string
  title: string
  organizer: string
  category?: AwardCategory
  description?: string
  /** Compatibility-only hint; rendering maps it in `shared/ui`, not an entity rule.
   * No lucide value is injected by entity `source`; consumers fall back to
   * `getAwardIcon` in `@/shared/ui/award-icons`. */
  icon?: LucideIcon
  /** Compatibility-only hint; rendering maps it in `shared/ui`, not an entity rule.
   * Consumers fall back to `getAwardGradient` in `@/shared/ui/award-styles`. */
  gradient?: string
  url?: string
  featured?: boolean
}

// ============================================================================
// HELPER - Category Label (Human-readable)
// ============================================================================
export const getAwardCategoryLabel = (category?: AwardCategory): string => {
  const map: Record<AwardCategory, string> = {
    startup: 'Startup',
    certification: 'certifications',
    achievement: 'Prestasi',
    partnership: 'Kemitraan',
    innovation: 'Inovasi',
    recognition: 'Pengakuan',
    custom: 'Lainnya'
  }
  return map[category || 'custom'] || 'Lainnya'
}

// ============================================================================
// HELPER - Utility Functions
// ============================================================================

/**
 * Sort awards by year (newest first by default)
 */
export const sortAwardsByYear = (
  awards: Award[],
  order: 'asc' | 'desc' = 'desc'
): Award[] => {
  return [...awards].sort((a, b) => {
    const yearA = parseInt(a.year)
    const yearB = parseInt(b.year)
    return order === 'desc' ? yearB - yearA : yearA - yearB
  })
}

/**
 * Group awards by year
 */
export const groupAwardsByYear = (
  awards: Award[]
): Record<string, Award[]> => {
  return awards.reduce((acc, award) => {
    if (!acc[award.year]) {
      acc[award.year] = []
    }
    acc[award.year].push(award)
    return acc
  }, {} as Record<string, Award[]>)
}

/**
 * Filter awards by year
 */
export const filterAwardsByYear = (
  awards: Award[],
  year: string
): Award[] => {
  return awards.filter(award => award.year === year)
}

/**
 * Filter awards by category
 */
export const filterAwardsByCategory = (
  awards: Award[],
  category: AwardCategory
): Award[] => {
  return awards.filter(award => award.category === category)
}

/**
 * Get featured awards only
 */
export const getFeaturedAwards = (awards: Award[]): Award[] => {
  return awards.filter(award => award.featured)
}

/**
 * Get unique years from awards
 */
export const getUniqueYears = (awards: Award[]): string[] => {
  return [...new Set(awards.map(a => a.year))].sort((a, b) => parseInt(b) - parseInt(a))
}

/**
 * Get unique categories from awards
 */
export const getUniqueCategories = (awards: Award[]): AwardCategory[] => {
  return [...new Set(awards.map(a => a.category || 'custom'))] as AwardCategory[]
}
