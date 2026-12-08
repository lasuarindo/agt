import type { TFunction } from 'i18next'
import type { Client, ClientCategory, ClientCategoryDetail } from './model'
import { ClientCategoryData, ClientsData } from './source'

const CATEGORY_LABELS: Record<ClientCategory, string> = {
  'fnb': 'F&B',
  'vaporize': 'Vaporize',
  'fashion': 'Fashion',
  'beauty': 'Kecantikan',
  'tech': 'Teknologi',
  'health': 'Kesehatan',
  'lifestyle': 'Lifestyle',
  'automotive': 'Otomotif',
  'education': 'Pendidikan',
  'merchandise': 'Merchandise',
  'custom': 'Lainnya'
}

export const getClientCategoryLabel = (category?: ClientCategory, t?: TFunction): string => {
  const fallback = CATEGORY_LABELS[category || 'custom'] || 'Lainnya'
  if (!t) return fallback
  return t(`data/clients:categories.${category || 'custom'}.label`, { defaultValue: fallback })
}

export const getClientCategoryById = (id: ClientCategory | 'all'): ClientCategoryDetail | undefined => {
  return ClientCategoryData.find(cat => cat.id === id)
}

export const getAllCategoryLabels = (): string[] => {
  return ClientCategoryData.map(cat => cat.label)
}

export const getAllCategoryIds = (): ClientCategory[] => {
  return ClientCategoryData
    .filter(cat => cat.id !== 'all')
    .map(cat => cat.id as ClientCategory)
}

export const getClientCategoryData = (id: ClientCategory | 'all'): ClientCategoryDetail | undefined => {
  return ClientCategoryData.find(item => item.id === id)
}

export const getClientCategoryOptions = (): Array<{
  value: ClientCategoryDetail['id']
  label: string
  description?: string
}> => {
  return ClientCategoryData.map(category => ({
    value: category.id,
    label: category.label,
    description: category.description
  }))
}

export const isCategoryValid = (id: string): boolean => {
  return ClientCategoryData.some(cat => cat.id === id)
}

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
