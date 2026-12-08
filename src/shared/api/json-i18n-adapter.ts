import type { TFunction } from 'i18next'
import type { ContentRepository } from '@/entities/repository'

/**
 * Adapter seam. A JSON + i18n `ContentRepository` today, an API-backed
 * `ContentRepository` later. `get<Entity>(t)` merge stays in `@i18n` `t(...)`
 * with `defaultValue`; pure entities in `src/entities` do not depend on transport.
 */
export type { ContentRepository } from '@/entities/repository'

/** Pure i18n merge hook: receives `t`, returns plain data, no side effects. */
export type I18nMerge<T> = (t: TFunction, source: T) => T
