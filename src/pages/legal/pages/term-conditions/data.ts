import type { TFunction } from 'i18next'
import { getHQOffice } from '@/entities/offices'

// ============================================================================
// DATA BUILDER - Locale JSON + inject dynamic office contacts
// ============================================================================
export const getTermsData = (t: TFunction) => {
  const office = getHQOffice()
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- locale JSON is a dynamic tree
  const data = t('data', { returnObjects: true }) as any
  const labels = data.contactUs.contactLabels as string[]
  data.contactUs.contacts = [
    { type: 'email', label: labels[0], value: office.email, href: `mailto:${office.email}` },
    { type: 'phone', label: labels[1], value: office.phoneDisplay, href: office.phoneLink },
    { type: 'address', label: labels[2], value: office.address, href: null }
  ]
  return data
}
