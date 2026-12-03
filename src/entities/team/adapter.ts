import type { TFunction } from 'i18next'
import type { TeamMember } from './model'
import { TeamData } from './source'

/** Pure i18n merge: `@i18n` `t`, `defaultValue`, `returnObjects`; no side effects. */
export const getTeamData = (t: TFunction): TeamMember[] =>
  TeamData.map((m) => {
    const key = `data/team:${m.id}`
    return {
      ...m,
      role: t(`${key}.role`, { defaultValue: m.role }),
      department: m.department ? t(`${key}.department`, { defaultValue: m.department }) : m.department,
      bio: t(`${key}.bio`, { defaultValue: m.bio }),
      experience: m.experience ? t(`${key}.experience`, { defaultValue: m.experience }) : m.experience,
      education: m.education ? t(`${key}.education`, { defaultValue: m.education }) : m.education,
      expertise: m.expertise ? (t(`${key}.expertise`, { returnObjects: true, defaultValue: m.expertise }) as string[]) : m.expertise,
    }
  })
