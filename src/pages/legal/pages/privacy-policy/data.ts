import type { TFunction } from 'i18next'
import { getHQOffice } from '@/entities/offices'

// ============================================================================
// DATA BUILDER - Locale JSON + inject dynamic office contacts
// ============================================================================
export const getPrivacyData = (t: TFunction) => {
  const office = getHQOffice()
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- locale JSON is a dynamic tree
  const data = t('data', { returnObjects: true }) as any

  data.hakAnda.callout.contacts = [
    { type: 'email', value: office.email, href: `mailto:${office.email}` },
    { type: 'phone', value: office.phoneDisplay, href: office.phoneLink }
  ]
  data.kontakKami.contacts = [
    { icon: 'Mail', label: data.kontakKami.contactLabels[0], value: office.email, href: `mailto:${office.email}` },
    { icon: 'Phone', label: data.kontakKami.contactLabels[1], value: office.phoneDisplay, href: office.phoneLink },
    { icon: 'MapPin', label: data.kontakKami.contactLabels[2], value: office.address, href: null }
  ]
  return data
}