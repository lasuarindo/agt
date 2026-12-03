import type { TFunction } from 'i18next'
import type { Investor, InvestorType } from './model'
import { InvestorsData } from './source'

// ============================================================================
// HELPER - Type Label
// ============================================================================
export const getInvestorTypeLabel = (type?: InvestorType, t?: TFunction): string => {
  const map: Record<InvestorType, string> = {
    'venture-capital': 'Venture Capital',
    'angel': 'Angel Investor',
    'corporate': 'Corporate Investor',
    'government': 'Government Fund',
    'strategic': 'Strategic Investor',
    'family-office': 'Family Office',
    'custom': 'Investor'
  }
  const fallback = map[type || 'custom'] || 'Investor'
  if (!t) return fallback
  return t(`data/investors:types.${type || 'custom'}`, { defaultValue: fallback })
}

// ============================================================================
// I18N HELPERS - Translate display fields (keeps structure/logos/gradients)
// ============================================================================

/**
 * Translate display fields of every investor (tagline, description).
 * `name`, `initial`, `gradient`, `logo`, `type`, `since` stay as-is.
 * `@i18n` `data/investors:items.${id}`, `defaultValue`.
 */
export const getInvestorsData = (t: TFunction): Investor[] =>
  InvestorsData.map(i => {
    const key = `data/investors:items.${i.id}`
    return {
      ...i,
      tagline: t(`${key}.tagline`, { defaultValue: i.tagline }),
      description: i.description ? t(`${key}.description`, { defaultValue: i.description }) : i.description
    }
  })
