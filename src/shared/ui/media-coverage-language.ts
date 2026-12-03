import type { CoverageLanguage } from '@/entities/media-coverage/model'

/** Language label mapping, kept out of `entities`; not re-exported from `@/entities/media-coverage`. */
export const getCoverageLanguageLabel = (language?: CoverageLanguage): string => {
  const map: Record<CoverageLanguage, string> = {
    'id': 'ID',
    'en': 'EN',
    'zh': '中文',
    'other': 'INT'
  }
  return map[language || 'id'] || 'ID'
}
