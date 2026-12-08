import type { ContentRepository } from '@/entities/repository'
import type { MediaCoverage } from './model'

/** Media coverage content repository; raw source + i18n adapter today, API later. */
export type MediaCoverageRepository = ContentRepository<MediaCoverage>
