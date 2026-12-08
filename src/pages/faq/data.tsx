import { Building2, Code2, CreditCard, Handshake, HelpCircle, Package, ScanLine, Shield } from 'lucide-react'
import type { FAQCategory, FAQItem } from '@/pages/faq/types'

// ============================================================================
// CATEGORY BUILDER (labels from i18n, counts from data)
// ============================================================================
export const buildCategories = (data: FAQItem[], t: (k: string) => string): FAQCategory[] => [
  { id: 'all', label: t('categories.all'), icon: <HelpCircle className="h-4 w-4" />, count: data.length },
  { id: 'about', label: t('categories.about'), icon: <Building2 className="h-4 w-4" />, count: data.filter(f => f.category === 'about').length },
  { id: 'services', label: t('categories.services'), icon: <Package className="h-4 w-4" />, count: data.filter(f => f.category === 'services').length },
  { id: 'technology', label: t('categories.technology'), icon: <Code2 className="h-4 w-4" />, count: data.filter(f => f.category === 'technology').length },
  { id: 'security', label: t('categories.security'), icon: <Shield className="h-4 w-4" />, count: data.filter(f => f.category === 'security').length },
  { id: 'verification', label: t('categories.verification'), icon: <ScanLine className="h-4 w-4" />, count: data.filter(f => f.category === 'verification').length },
  { id: 'partners', label: t('categories.partners'), icon: <Handshake className="h-4 w-4" />, count: data.filter(f => f.category === 'partners').length },
  { id: 'pricing', label: t('categories.pricing'), icon: <CreditCard className="h-4 w-4" />, count: data.filter(f => f.category === 'pricing').length },
]
