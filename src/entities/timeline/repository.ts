import type { ContentRepository } from '@/entities/repository'
import type { TimelineItem } from './model'

/** Timeline content repository; JSON source + i18n adapter today, API later. */
export type TimelineRepository = ContentRepository<TimelineItem>
