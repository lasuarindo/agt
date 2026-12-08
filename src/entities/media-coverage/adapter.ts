import type { TFunction } from 'i18next'
import type { CoverageCategory, MediaCoverage } from './model'
import { MediaCoverageData } from './source'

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

/**
 * Pure i18n merge via `@i18n` `t`, key `data/media-coverage:${id}`, `defaultValue`;
 * no side effects.
 * Translate display fields of every coverage (title, description, quote).
 * `outlet`, `date`, `year`, `category`, `language`, `url` stay as-is.
 */
export const getMediaCoverageData = (t: TFunction): MediaCoverage[] =>
  MediaCoverageData.map(c => {
    const key = `data/media-coverage:${c.id}`
    return {
      ...c,
      title: c.title ? t(`${key}.title`, { defaultValue: c.title }) : c.title,
      description: c.description ? t(`${key}.description`, { defaultValue: c.description }) : c.description,
      quote: c.quote ? t(`${key}.quote`, { defaultValue: c.quote }) : c.quote
    }
  })
