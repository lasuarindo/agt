import { ArrowRight, Briefcase, GraduationCap, Users, UserRound } from 'lucide-react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { getFeaturedTeam, getTeamData, getUniqueDepartments } from '@/entities/team'
import { Section } from '@/shared/ui/Section'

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
    { value: `${totalTeam}`, label: t('overview:team.statLabel'), icon: Users },
    { value: `${totalDepartments}`, label: t('overview:team.mobileDepartments'), icon: Briefcase },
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
          <li key={member.id} className="u-lift flex flex-col rounded-[var(--radius-card)] border border-line bg-paper p-5 md:p-6">
            <div className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border border-line bg-cream text-gold-deep" aria-hidden="true">
              {member.photo ? (
                <img src={member.photo} alt="" className="h-full w-full object-cover" />
              ) : (
                <UserRound className="h-7 w-7" />
              )}
            </div>
            <h3 className="mt-4 text-lg font-normal tracking-tight">{member.name}</h3>
            <p className="mt-1 text-sm font-medium text-gold-deep">{member.role}</p>
            {member.department && <p className="mt-1 text-xs uppercase tracking-[0.12em] text-muted">{member.department}</p>}
            <p className="mt-3 text-sm leading-relaxed text-muted">{member.bio}</p>
            <ul className="mt-3 space-y-1.5 border-t border-line pt-3 text-xs text-muted">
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
        <ul className="flex flex-wrap gap-3">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <li key={stat.label} className="flex items-center gap-3 rounded-[var(--radius-card)] border border-line bg-cream px-4 py-3">
                <Icon aria-hidden="true" className="h-5 w-5 text-gold-deep" />
                <span className="text-2xl font-normal tabular-nums text-ink">{stat.value}</span>
                <span className="text-sm text-muted">{stat.label}</span>
              </li>
            )
          })}
        </ul>

        <Link
          to="/about/our-team"
          className="u-step inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-card)] border border-line bg-paper px-5 py-2.5 text-sm font-medium text-ink hover:border-gold hover:bg-cream"
        >
          {t('overview:team.ctaTitle')}
          <ArrowRight aria-hidden="true" className="h-4 w-4 text-gold-deep" />
        </Link>
      </div>
    </Section>
  )
}
