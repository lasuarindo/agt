import type { LucideIcon } from 'lucide-react'

// ============================================================================
// TYPES
// ============================================================================
export type CoverageCategory =
  | 'news'              // Berita
  | 'interview'         // Wawancara
  | 'podcast'           // Podcast
  | 'video'             // Video/TV
  | 'press-release'     // Press Release
  | 'award'             // recognition
  | 'magazine'          // Majalah
  | 'other'             // Lainnya

export type CoverageLanguage = 'id' | 'en' | 'zh' | 'other'

export type MediaCoverage = {
  // Required - Minimal info yang harus ada
  id: string
  outlet: string              // Nama media (wajib)

  // Optional - Bisa ada atau tidak
  title?: string              // Judul artikel (optional)
  url?: string                // Link artikel (optional)
  date?: string               // Tanggal (optional)
  year?: string               // Tahun saja (optional, alternatif dari date)

  // Media Info
  outletLogo?: string         // Logo media
  outletUrl?: string          // Website media

  // Content (optional)
  category?: CoverageCategory
  language?: CoverageLanguage | string
  description?: string
  quote?: string
  author?: string

  // Display (optional)
  featured?: boolean
  gradient?: string
  icon?: LucideIcon

  // Notes internal (tidak ditampilkan)
  notes?: string
}

// ============================================================================
// HELPER - Category Label
// ============================================================================
export const getCoverageCategoryLabel = (category?: CoverageCategory): string => {
  const map: Record<CoverageCategory, string> = {
    'news': 'Berita',
    'interview': 'Wawancara',
    'podcast': 'Podcast',
    'video': 'Video',
    'press-release': 'Press Release',
    'award': 'recognition',
    'magazine': 'Majalah',
    'other': 'Liputan'
  }
  return map[category || 'other'] || 'Liputan'
}

// ============================================================================
// HELPER - Format Date
// ============================================================================
export const formatCoverageDate = (coverage: MediaCoverage): string => {
  if (coverage.year) return coverage.year
  if (coverage.date) {
    if (coverage.date.includes('-')) {
      const d = new Date(coverage.date)
      return d.toLocaleDateString('id-ID', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    }
    return coverage.date
  }
  return 'Tanggal tidak tersedia'
}

// ============================================================================
// HELPER - Get Display Title
// ============================================================================
export const getDisplayTitle = (coverage: MediaCoverage): string => {
  if (coverage.title) return coverage.title
  return `Liputan ${coverage.outlet}`
}

// ============================================================================
// HELPER - Utility Functions
// ============================================================================

/**
 * Filter coverage by category
 */
export const filterCoverageByCategory = (
  coverages: MediaCoverage[],
  category: CoverageCategory
): MediaCoverage[] => {
  return coverages.filter(c => c.category === category)
}

export const getFeaturedCoverage = (coverages: MediaCoverage[]): MediaCoverage[] => {
  return coverages.filter(c => c.featured)
}

export const sortCoverageByDate = (
  coverages: MediaCoverage[],
  order: 'asc' | 'desc' = 'desc'
): MediaCoverage[] => {
  return [...coverages].sort((a, b) => {
    const dateA = new Date(a.date || a.year || '0').getTime()
    const dateB = new Date(b.date || b.year || '0').getTime()
    return order === 'desc' ? dateB - dateA : dateA - dateB
  })
}

export const getUniqueOutlets = (coverages: MediaCoverage[]): string[] => {
  return [...new Set(coverages.map(c => c.outlet))]
}

/**
 * Get unique categories from coverage
 */
export const getUniqueCoverageCategories = (coverages: MediaCoverage[]): CoverageCategory[] => {
  return [...new Set(coverages.map(c => c.category || 'other'))] as CoverageCategory[]
}

/**
 * Get coverage count by year
 */
export const getCoverageCountByYear = (coverages: MediaCoverage[]): Record<string, number> => {
  return coverages.reduce((acc, c) => {
    const year = c.date?.split('-')[0] || 'Unknown'
    acc[year] = (acc[year] || 0) + 1
    return acc
  }, {} as Record<string, number>)
}
