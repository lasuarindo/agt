import type { TFunction } from 'i18next'
import { ClientCategoryData } from './source'

export type ClientCategory =
  | 'fnb'             // F&B
  | 'vaporize'        // Vaping
  | 'fashion'         // Fashion, Apparel, Sportswear
  | 'beauty'          // Kosmetik, Perawatan
  | 'tech'            // Elektronik, Gadget
  | 'health'          // Farmasi, Kesehatan
  | 'lifestyle'       // Lifestyle, Luxury Goods
  | 'automotive'      // Otomotif
  | 'education'       // Pendidikan
  | 'custom'          // Lainnya
  | 'merchandise'

export type ClientCategoryDetail = {
  id: ClientCategory | 'all'
  label: string
  description?: string
}

export type Client = {
  id: string
  name: string
  industry: string
  category?: ClientCategory
  since: string
  description?: string
  logo?: string
  website?: string
  location?: string
  /** Presentation-only hint; rendering maps it in `shared/ui`, not an entity rule. Pending removal. */
  gradient?: string
}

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

export const filterClientsByCategory = (
  clients: Client[],
  category: ClientCategory | 'all'
): Client[] => {
  if (category === 'all') return clients
  return clients.filter(c => c.category === category)
}

export const sortClientsByYear = (
  clients: Client[],
  order: 'asc' | 'desc' = 'desc'
): Client[] => {
  return [...clients].sort((a, b) => {
    const yearA = parseInt(a.since)
    const yearB = parseInt(b.since)
    return order === 'desc' ? yearB - yearA : yearA - yearB
  })
}

export const getUniqueClientCategories = (clients: Client[]): ClientCategory[] => {
  return [...new Set(clients.map(c => c.category || 'custom'))] as ClientCategory[]
}

export const getClientsCountByYear = (clients: Client[]): Record<string, number> => {
  return clients.reduce((acc, c) => {
    acc[c.since] = (acc[c.since] || 0) + 1
    return acc
  }, {} as Record<string, number>)
}

export const getClientsCountByCategory = (clients: Client[]): Record<ClientCategory, number> => {
  return clients.reduce((acc, c) => {
    const cat = c.category || 'custom'
    acc[cat] = (acc[cat] || 0) + 1
    return acc
  }, {} as Record<ClientCategory, number>)
}

export const getUniqueClientYears = (clients: Client[]): string[] => {
  return [...new Set(clients.map(c => c.since))].sort((a, b) => parseInt(b) - parseInt(a))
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
