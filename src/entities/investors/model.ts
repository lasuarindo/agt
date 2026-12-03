import type { LucideIcon } from 'lucide-react'

// ============================================================================
// TYPES
// ============================================================================
export type InvestorType =
  | 'venture-capital'    // VC firm
  | 'angel'              // Angel investor
  | 'corporate'          // Corporate investor
  | 'government'         // Government fund
  | 'strategic'          // Strategic investor
  | 'family-office'      // Family office
  | 'custom'             // Custom type

export type Investor = {
  id: string
  name: string
  tagline: string
  initial: string
  gradient: string
  logo?: string
  icon?: LucideIcon
  type?: InvestorType
  since?: string
  description?: string
  investmentStage?: string // Seed, Series A, B, etc.
  website?: string
  featured?: boolean
}

// ============================================================================
// HELPER - Utility Functions
// ============================================================================

/**
 * Filter investors by type
 */
export const filterInvestorsByType = (
  investors: Investor[],
  type: InvestorType
): Investor[] => {
  return investors.filter(i => i.type === type)
}

/**
 * Get featured investors only
 */
export const getFeaturedInvestors = (investors: Investor[]): Investor[] => {
  return investors.filter(i => i.featured)
}

/**
 * Sort investors by year (newest first)
 */
export const sortInvestorsByYear = (
  investors: Investor[],
  order: 'asc' | 'desc' = 'desc'
): Investor[] => {
  return [...investors].sort((a, b) => {
    const yearA = parseInt(a.since || '0')
    const yearB = parseInt(b.since || '0')
    return order === 'desc' ? yearB - yearA : yearA - yearB
  })
}

/**
 * Get unique types from investors
 */
export const getUniqueInvestorTypes = (investors: Investor[]): InvestorType[] => {
  return [...new Set(investors.map(i => i.type || 'custom'))] as InvestorType[]
}
