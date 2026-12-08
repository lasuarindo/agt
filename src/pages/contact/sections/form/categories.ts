import {
  Building2,
  Handshake,
  HeadphonesIcon,
  HelpCircle,
  Newspaper,
  type LucideIcon,
} from 'lucide-react'

export interface ContactCategoryOption {
  /** Stable value sent to the API. */
  value: string
  Icon: LucideIcon
}

/**
 * The only list of contact categories. `value` is the machine key the mail
 * service receives; the label comes from `contact:form.categories.<index>.label`
 * in the same order. Add a category here and its label in both locale files.
 */
export const CONTACT_CATEGORIES: ContactCategoryOption[] = [
  { value: 'general', Icon: HelpCircle },
  { value: 'sales', Icon: Handshake },
  { value: 'support', Icon: HeadphonesIcon },
  { value: 'enterprise', Icon: Building2 },
  { value: 'media', Icon: Newspaper },
]

/** Flat list for API-side mapping or validation. */
export const CONTACT_CATEGORY_VALUES = CONTACT_CATEGORIES.map((category) => category.value)

/** Default when nothing is chosen. */
export const DEFAULT_CONTACT_CATEGORY = 'general'
