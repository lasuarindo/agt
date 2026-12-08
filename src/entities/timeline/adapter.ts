import type { TFunction } from 'i18next'
import type { TimelineItem } from './model'
import { timelineData } from './source'

/**
 * Mendapatkan data timeline lengkap (opsional translate via t).
 *
 * Pure i18n merge: `@i18n` `t`, `defaultValue`; keys `data/timeline:${i}` title/desc.
 * RAW vs translated: pure model helpers operate on raw `timelineData` (`source`),
 * NOT on the translated output of `getTimelineData`. No side effects.
 */
export const getTimelineData = (t?: TFunction): TimelineItem[] => {
  if (!t) return timelineData
  return timelineData.map((item, i) => {
    const key = `data/timeline:${i}`
    return {
      ...item,
      title: t(`${key}.title`, { defaultValue: item.title }),
      desc: t(`${key}.desc`, { defaultValue: item.desc })
    }
  })
}

/**
 * Mendapatkan hanya milestone yang di-highlight
 */
export const getHighlightedMilestones = (t?: TFunction): TimelineItem[] => {
  return getTimelineData(t).filter(item => item.highlight)
}
