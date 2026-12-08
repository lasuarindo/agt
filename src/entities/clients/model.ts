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
