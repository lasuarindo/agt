import type { ContentRepository } from '@/entities/repository'
import type { OfficeProps } from './model'

/** Office content repository; JSON source + i18n adapter today, API later. */
export type OfficeRepository = ContentRepository<OfficeProps>
