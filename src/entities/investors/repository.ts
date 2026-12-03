import type { ContentRepository } from '@/entities/repository'
import type { Investor } from './model'

/** Investor content repository; raw source + i18n adapter today, API later. */
export type InvestorRepository = ContentRepository<Investor>
