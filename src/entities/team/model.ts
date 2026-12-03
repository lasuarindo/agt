import type { LucideIcon } from 'lucide-react'

export type TeamRole =
  | 'c-level'
  | 'director'
  | 'head'
  | 'manager'
  | 'lead'
  | 'specialist'
  | 'custom'

export type SocialLink = {
  platform: 'email' | 'website'
  url: string
  icon?: LucideIcon
}

export type TeamMember = {
  id: string
  name: string
  role: string
  department?: string
  category?: TeamRole
  initial: string
  /** Presentation-only hint; rendering maps it in `shared/ui`, not an entity rule. */
  gradient?: string
  photo?: string
  bio: string
  experience?: string
  education?: string
  expertise?: string[]
  social?: SocialLink[]
  featured?: boolean
  joinYear?: string
}

export const getTeamCategoryLabel = (category?: TeamRole): string => {
  const map: Record<TeamRole, string> = {
    'c-level': 'C-Level',
    'director': 'Director',
    'head': 'Head',
    'manager': 'Manager',
    'lead': 'Lead',
    'specialist': 'Specialist',
    'custom': 'Team',
  }
  return map[category || 'custom'] || 'Team'
}

export const getFeaturedTeam = (team: TeamMember[]): TeamMember[] =>
  team.filter((m) => m.featured)

export const filterTeamByCategory = (team: TeamMember[], category: TeamRole): TeamMember[] =>
  team.filter((m) => m.category === category)

export const filterTeamByDepartment = (team: TeamMember[], department: string): TeamMember[] =>
  team.filter((m) => m.department?.toLowerCase() === department.toLowerCase())

export const getUniqueDepartments = (team: TeamMember[]): string[] =>
  [...new Set(team.map((m) => m.department).filter(Boolean))] as string[]

export const getUniqueCategories = (team: TeamMember[]): TeamRole[] =>
  [...new Set(team.map((m) => m.category || 'custom'))] as TeamRole[]
