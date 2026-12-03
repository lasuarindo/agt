import type { TFunction } from 'i18next'
import type { MediaCoverage } from './model'
import { MediaCoverageData } from './source'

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
