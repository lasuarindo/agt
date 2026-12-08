import type { ContentRepository } from '@/entities/repository'
import type { Supporter } from './model'

/** Supporter content repository; raw source + i18n adapter today, API later. */
export type SupporterRepository = ContentRepository<Supporter>
