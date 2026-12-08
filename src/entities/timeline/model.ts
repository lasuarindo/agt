import type { LucideIcon } from 'lucide-react'

// ============================================================================
// TYPES & INTERFACES (pure; no i18n, no lucide values, no React)
// ============================================================================

/**
 * Kategori timeline untuk filtering dan grouping
 */
export type TimelineCategory =
  | 'milestone'      // Pencapaian utama perusahaan
  | 'achievement'    // recognition & certifications
  | 'partnership'    // Kemitraan strategis
  | 'expansion'      // Ekspansi produk/pasar
  | 'technology'     // Peluncuran teknologi baru

/**
 * Tahun-tahun penting dalam timeline
 */
export type TimelineYear = '2017' | '2018' | '2019' | '2020' | '2021' | '2022' | '2023' | '2024' | '2025'

/**
 * Quarter dalam setahun
 */
export type TimelineQuarter = 'Q1' | 'Q2' | 'Q3' | 'Q4'

/**
 * Interface untuk setiap item timeline
 */
export interface TimelineItem {
  /** Tahun kejadian */
  year: TimelineYear | string

  /** Quarter kejadian (opsional, beberapa event tidak spesifik quarter) */
  quarter?: TimelineQuarter

  /** Judul event */
  title: string

  /** Deskripsi detail event */
  desc: string

  /** Apakah ini milestone penting (untuk styling highlight) */
  highlight?: boolean

  /** Icon Lucide React (optional; icon mapping moved out of entity; type kept for compatibility) */
  icon?: LucideIcon

  /** Kategori event untuk filtering */
  category?: TimelineCategory

  /** Tags tambahan untuk label (misal: "International", "Partnership") */
  tags?: string[]

  /** URL opsional untuk detail lebih lanjut */
  link?: string
}

/**
 * Interface untuk statistik timeline
 */
export interface TimelineStats {
  totalEvents: number
  highlightedEvents: number
  yearRange: { start: string; end: string }
  yearsActive: number
  categoryCount: Record<TimelineCategory, number>
}

/**
 * Interface untuk filter timeline
 */
export interface TimelineFilter {
  year?: TimelineYear | string
  category?: TimelineCategory
  highlightedOnly?: boolean
  searchQuery?: string
}

// ============================================================================
// PURE HELPERS (no i18n / no lucide value / no React; operate on `source`)
// ============================================================================

/**
 * Format label waktu untuk ditampilkan (misal: "2017 Q2")
 */
export const formatTimelineLabel = (item: TimelineItem): string => {
  return item.quarter ? `${item.year} ${item.quarter}` : item.year
}

/**
 * Mendapatkan item timeline berikutnya
 */
export const getNextTimelineItemIn = (source: readonly TimelineItem[], currentIndex: number): TimelineItem | null => {
  return source[currentIndex + 1] || null
}

/**
 * Mendapatkan item timeline sebelumnya
 */
export const getPreviousTimelineItemIn = (source: readonly TimelineItem[], currentIndex: number): TimelineItem | null => {
  return source[currentIndex - 1] || null
}

/**
 * Filter timeline dengan multiple criteria
 */
export const filterTimelineIn = (source: readonly TimelineItem[], filter: TimelineFilter): TimelineItem[] => {
  return source.filter(item => {
    if (filter.year && item.year !== filter.year) return false
    if (filter.category && item.category !== filter.category) return false
    if (filter.highlightedOnly && !item.highlight) return false
    if (filter.searchQuery) {
      const query = filter.searchQuery.toLowerCase()
      const searchableText = `${item.title} ${item.desc} ${item.tags?.join(' ') || ''}`.toLowerCase()
      if (!searchableText.includes(query)) return false
    }
    return true
  })
}

/**
 * Filter timeline berdasarkan tahun
 */
export const getTimelineByYearIn = (source: readonly TimelineItem[], year: TimelineYear | string): TimelineItem[] => {
  return source.filter(item => item.year === year)
}

/**
 * Filter timeline berdasarkan kategori
 */
export const getTimelineByCategoryIn = (source: readonly TimelineItem[], category: TimelineCategory): TimelineItem[] => {
  return source.filter(item => item.category === category)
}

/**
 * Mendapatkan daftar tahun unik dari timeline
 */
export const getUniqueYearsIn = (source: readonly TimelineItem[]): string[] => {
  const years = new Set(source.map(item => item.year))
  return Array.from(years).sort()
}

/**
 * Mendapatkan daftar kategori yang digunakan
 */
export const getUsedCategoriesIn = (source: readonly TimelineItem[]): TimelineCategory[] => {
  const categories = new Set(
    source
      .map(item => item.category)
      .filter((cat): cat is TimelineCategory => cat !== undefined)
  )
  return Array.from(categories)
}

/**
 * Menghitung statistik timeline
 */
export const getTimelineStatsIn = (source: readonly TimelineItem[]): TimelineStats => {
  const categoryCount = {
    milestone: 0,
    achievement: 0,
    partnership: 0,
    expansion: 0,
    technology: 0
  }

  source.forEach(item => {
    if (item.category) {
      categoryCount[item.category]++
    }
  })

  const years = getUniqueYearsIn(source)

  return {
    totalEvents: source.length,
    highlightedEvents: source.filter(item => item.highlight).length,
    yearRange: {
      start: years[0],
      end: years[years.length - 1]
    },
    yearsActive: years.length,
    categoryCount
  }
}

/**
 * Group timeline items by year
 */
export const groupTimelineByYearIn = (source: readonly TimelineItem[]): Record<string, TimelineItem[]> => {
  return source.reduce((acc, item) => {
    if (!acc[item.year]) {
      acc[item.year] = []
    }
    acc[item.year].push(item)
    return acc
  }, {} as Record<string, TimelineItem[]>)
}

/**
 * Group timeline items by category
 */
export const groupTimelineByCategoryIn = (source: readonly TimelineItem[]): Record<TimelineCategory, TimelineItem[]> => {
  const grouped = {} as Record<TimelineCategory, TimelineItem[]>

  source.forEach(item => {
    if (item.category) {
      if (!grouped[item.category]) {
        grouped[item.category] = []
      }
      grouped[item.category].push(item)
    }
  })

  return grouped
}
