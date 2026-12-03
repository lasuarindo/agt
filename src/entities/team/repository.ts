import type { ContentRepository } from '@/entities/repository'
import type { TeamMember } from './model'

/** Team content repository; JSON source + i18n adapter today, API later. */
export type TeamRepository = ContentRepository<TeamMember>
