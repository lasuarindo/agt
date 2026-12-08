import type { TFunction } from 'i18next'
import { getInvestorsData, type Investor } from '@/entities/investors'

export interface InvestorContent {
  badge: string
  title: string
  subtitle: string
  ctaTitle: string
  ctaDesc: string
  ctaButton: string
  investors: Investor[]
}

/** Same copy and records for every investor layout. */
export function getInvestorContent(t: TFunction): InvestorContent {
  return {
    badge: t('investors.badge'),
    title: `${t('investors.titlePre')} ${t('investors.titleHighlight')}`,
    subtitle: t('investors.subtitle'),
    ctaTitle: t('investors.ctaTitle'),
    ctaDesc: t('investors.ctaDesc'),
    ctaButton: t('investors.ctaButton'),
    investors: getInvestorsData(t),
  }
}

/** Display a bare domain instead of the full URL, without inventing a label. */
export function websiteLabel(url?: string): string {
  if (!url) return ''
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

export interface InvestorVariantProps {
  /** Section id; the preview passes a unique one per variant. */
  id?: string
}
