import { ArrowRight, Briefcase, Users } from 'lucide-react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { getFeaturedTeam, getTeamData, getUniqueDepartments } from '@/entities/team'
import { MemberPortrait } from '@/pages/about/pages/our-team/MemberProfile'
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
      rule="short"
      eyebrow={t('overview:team.badge')}
      title={`${t('overview:team.titlePre')} ${t('overview:team.titleHighlight')}`}
      lead={t('overview:team.subtitle')}
      tone="paper"
    >
      <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {leadership.map((member) => (
          <li key={member.id} className="group">
            <Link
              to="/about/our-team"
              aria-label={`${member.name} - ${member.role}`}
              className="block"
            >
              <span className="relative block overflow-hidden">
                <MemberPortrait member={member} className="aspect-[4/5] w-full" />
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 translate-y-full border-t border-line bg-paper px-4 py-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100"
                >
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="text-xs font-medium uppercase tracking-[0.14em] text-gold-deep">
                      {member.department}
                    </span>
                    {member.joinYear && (
                      <span className="text-xs tabular-nums text-muted">{member.joinYear}</span>
                    )}
                  </span>
                </span>
              </span>

              <span className="mt-3 block text-lg font-normal tracking-tight transition-colors duration-300 group-hover:text-gold-deep">
                {member.name}
              </span>
              <span className="mt-0.5 block text-sm font-medium text-gold-deep">{member.role}</span>
            </Link>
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
