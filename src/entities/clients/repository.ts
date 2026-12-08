import type { ContentRepository } from '@/entities/repository'
import type { Client } from './model'

/** Client content repository; JSON source + i18n adapter today, API later. */
export type ClientRepository = ContentRepository<Client>
