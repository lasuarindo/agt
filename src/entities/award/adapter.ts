import type { TFunction } from 'i18next'
import type { Award } from './model'
import { AwardsData } from './source'

// ============================================================================
// I18N HELPERS - Translate display fields (keeps structure/icons/gradients)
// ============================================================================

/**
 * Translate display fields of every award (title, description).
 * `organizer`, `year`, `category`, `gradient`, `icon` stay as-is.
 * `@i18n` `t`, `data/awards:${id}` keys, `defaultValue`; no side effects.
 */
export const getAwardsData = (t: TFunction): Award[] =>
  AwardsData.map(a => {
    if (!a.id) return a
    const key = `data/awards:${a.id}`
    return {
      ...a,
      title: t(`${key}.title`, { defaultValue: a.title }),
      description: a.description ? t(`${key}.description`, { defaultValue: a.description }) : a.description
    }
  })
