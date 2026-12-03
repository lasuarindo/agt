/**
 * Repository contract, defined inward. Content is served from a pure source
 * (JSON + i18n adapter today, API adapter later) behind this same interface.
 * Implementations live outside `entities`, never inside.
 */
export interface ContentRepository<T> {
  /** All items. Sync today; API-backed implementations may return a Promise. */
  list(): readonly T[] | Promise<readonly T[]>
  /** One item by id, or undefined. Sync today; may return a Promise. */
  byId(id: string): T | undefined | Promise<T | undefined>
}
