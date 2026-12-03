import type { TFunction } from 'i18next'
import type { OfficeProps } from './model'
import { OfficesData } from './source'

// ============================================================================
// I18N HELPERS - Translate display fields (keeps addresses/phones/emails)
// ============================================================================

/**
 * Translate display fields of every office (label, description, operating
 * hours, holidays, notes). `city`, `countryName`, `address`, `email`, `phone*`
 * and `mapsUrl` stay as-is.
 */
export const getOfficesData = (t: TFunction): OfficeProps[] =>
  OfficesData.map(o => {
    const key = `data/offices:${o.id}`
    return {
      ...o,
      label: t(`${key}.label`, { defaultValue: o.label }),
      description: t(`${key}.description`, { defaultValue: o.description }),
      operatingHours: o.operatingHours.map((h, i) => ({
        ...h,
        day: t(`${key}.operatingHours.${i}.day`, { defaultValue: h.day }),
        hours: t(`${key}.operatingHours.${i}.hours`, { defaultValue: h.hours })
      })),
      holidays: t(`${key}.holidays`, { returnObjects: true, defaultValue: o.holidays }) as string[],
      notes: o.notes ? t(`${key}.notes`, { defaultValue: o.notes }) : o.notes
    }
  })
