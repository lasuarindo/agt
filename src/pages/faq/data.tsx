import { Building2, Code2, CreditCard, Handshake, HelpCircle, Package, ScanLine, Shield } from 'lucide-react'
import type { FAQCategory, FAQItem } from '@/pages/faq/types'

// ============================================================================
// CATEGORY BUILDER (labels from i18n, counts from data)
// ============================================================================
export const buildCategories = (data: FAQItem[], t: (k: string) => string): FAQCategory[] => [
  {
    id: 'all',
    label: t('categories.all'),
    icon: <HelpCircle className="w-4 h-4" />,
    color: 'text-[#8C6F3D]',
    bgColor: 'bg-[#E8D09E]/20',
    borderColor: 'border-[#E8D09E]/40',
    count: data.length
  },
  {
    id: 'about',
    label: t('categories.about'),
    icon: <Building2 className="w-4 h-4" />,
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
    borderColor: 'border-blue-200',
    count: data.filter(f => f.category === 'about').length
  },
  {
    id: 'services',
    label: t('categories.services'),
    icon: <Package className="w-4 h-4" />,
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-100',
    borderColor: 'border-emerald-200',
    count: data.filter(f => f.category === 'services').length
  },
  {
    id: 'technology',
    label: t('categories.technology'),
    icon: <Code2 className="w-4 h-4" />,
    color: 'text-purple-600',
    bgColor: 'bg-purple-100',
    borderColor: 'border-purple-200',
    count: data.filter(f => f.category === 'technology').length
  },
  {
    id: 'security',
    label: t('categories.security'),
    icon: <Shield className="w-4 h-4" />,
    color: 'text-rose-600',
    bgColor: 'bg-rose-100',
    borderColor: 'border-rose-200',
    count: data.filter(f => f.category === 'security').length
  },
  {
    id: 'verification',
    label: t('categories.verification'),
    icon: <ScanLine className="w-4 h-4" />,
    color: 'text-amber-600',
    bgColor: 'bg-amber-100',
    borderColor: 'border-amber-200',
    count: data.filter(f => f.category === 'verification').length
  },
  {
    id: 'partners',
    label: t('categories.partners'),
    icon: <Handshake className="w-4 h-4" />,
    color: 'text-teal-600',
    bgColor: 'bg-teal-100',
    borderColor: 'border-teal-200',
    count: data.filter(f => f.category === 'partners').length
  },
  {
    id: 'pricing',
    label: t('categories.pricing'),
    icon: <CreditCard className="w-4 h-4" />,
    color: 'text-orange-600',
    bgColor: 'bg-orange-100',
    borderColor: 'border-orange-200',
    count: data.filter(f => f.category === 'pricing').length
  }
]
