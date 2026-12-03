import type { TFunction } from 'i18next'
import type { Client, ClientCategoryDetail } from './model'
import { ClientCategoryData, ClientsData } from './source'

/** Pure i18n merge: `@i18n` `t`, `data/clients:...`, `defaultValue`; no side effects. */
export const getClientsData = (t: TFunction): Client[] =>
  ClientsData.map(c => {
    const key = `data/clients:items.${c.id}`
    return {
      ...c,
      industry: t(`${key}.industry`, { defaultValue: c.industry }),
      description: c.description ? t(`${key}.description`, { defaultValue: c.description }) : c.description
    }
  })

/** Translate category labels/descriptions for filter pills and selects. */
export const getClientCategories = (t: TFunction): ClientCategoryDetail[] =>
  ClientCategoryData.map(cat => ({
    ...cat,
    label: t(`data/clients:categories.${cat.id}.label`, { defaultValue: cat.label }),
    description: cat.description
      ? t(`data/clients:categories.${cat.id}.description`, { defaultValue: cat.description })
      : cat.description
  }))
