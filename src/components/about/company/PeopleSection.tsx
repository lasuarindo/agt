import { Briefcase, GraduationCap, Users, UserRound, ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { getFeaturedTeam, getTeamData, getUniqueDepartments } from '@/data/team'
import { Section } from '@/ui/Section'

/**
 * `/about` section 05 `people` (paper). One idea: led by experts.
 * `team` data (4 leadership) + `overview:team` stats; icon placeholders; real
 * link to `/about/our-team`.
 *
 * Photo slot (per member, none exists yet): `TeamMember.photo`; a `UserRound`
 * icon stands in until a real photograph is supplied. See ADR 0010.
 */
export default function PeopleSection() {
  const { t } = useTranslation(['overview', 'data/team'])
  const team = getTeamData(t)
  const leadership = getFeaturedTeam(team)

  const totalTeam = team.length
  const totalDepartments = getUniqueDepartments(team).length
  const stats = [
    { value: `${totalTeam}`, label: t('overview:team.statLabel') },
    { value: `${totalDepartments}`, label: t('overview:team.mobileDepartments') },
  ]

  return (
    <Section
      id="people"
      index="05"
      eyebrow={t('overview:team.badge')}
      title={`${t('overview:team.titlePre')} ${t('overview:team.titleHighlight')}`}
      lead={t('overview:team.subtitle')}
      tone="paper"
      screens={2}
    >
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4 md:gap-6">
        {leadership.map((member) => (
          <li key={member.id} className="rounded-[var(--radius-card)] border border-line bg-paper p-5 md:p-6">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-line bg-cream text-gold-deep" aria-hidden="true">
              <UserRound className="h-7 w-7" />
            </div>
            <h3 className="mt-4 text-lg font-normal tracking-tight">{member.name}</h3>
            <p className="mt-1 text-sm font-medium text-gold-deep">{member.role}</p>
            {member.department && <p className="mt-1 text-xs uppercase tracking-[0.12em] text-muted">{member.department}</p>}
            <p className="mt-3 text-sm leading-relaxed text-muted">{member.bio}</p>
            <ul className="mt-3 space-y-1.5 text-xs text-muted">
              {member.experience && (
                <li className="flex items-start gap-2">
                  <Briefcase aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                  <span>{member.experience}</span>
                </li>
              )}
              {member.education && (
                <li className="flex items-start gap-2">
                  <GraduationCap aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                  <span>{member.education}</span>
                </li>
              )}
            </ul>
          </li>
        ))}
      </ul>

      <div className="mt-10 flex flex-col gap-6 border-t border-line pt-6 md:flex-row md:items-center md:justify-between">
        <ul className="flex flex-wrap gap-x-8 gap-y-3">
          {stats.map((stat) => (
            <li key={stat.label} className="flex items-center gap-2 text-sm text-muted">
              <Users aria-hidden="true" className="h-4 w-4 text-gold-deep" />
              <span className="font-medium text-ink tabular-nums">{stat.value}</span>
              <span>{stat.label}</span>
            </li>
          ))}
        </ul>

        <Link
          to="/about/our-team"
          className="u-underline inline-flex min-h-11 items-center gap-2 text-sm font-medium text-gold-deep"
        >
          {t('overview:team.ctaTitle')}
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </div>
    </Section>
  )
}
