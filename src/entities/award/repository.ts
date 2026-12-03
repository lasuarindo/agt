import type { ContentRepository } from '@/entities/repository'
import type { Award } from './model'

/** Award content repository; raw source + i18n adapter today, API later. */
export type AwardRepository = ContentRepository<Award>
