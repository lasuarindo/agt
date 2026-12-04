import { Briefcase, GraduationCap, Heart, Sparkles, Target, UserRound, Users, Zap } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { getTeamData, getUniqueDepartments, type TeamMember } from '@/entities/team'
import { Button } from '@/shared/ui/Button'
import { Section } from '@/shared/ui/Section'

/**
 * `/about/our-team` — standalone page (not an anchor), redesigned with
 * `Section`/`Button`/tokens. Richer detail than the `/about` people summary:
 * full profile per member (bio, experience, education, expertise, join year),
 * team values, stats. No filters, no modals, no scroll reveals. `ourteam`
 * i18n namespace + `data/team`. Icon placeholders; `TeamMember.photo` slot.
 */
const VALUE_ICONS = [Heart, Zap, Target] as const

function MemberCard({ member, t }: { member: TeamMember; t: ReturnType<typeof useTranslation>['t'] }) {
  return (
    <li className="u-lift rounded-[var(--radius-card)] border border-line bg-paper p-6">
      <div className="relative mb-4 flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl border border-line bg-cream text-gold-deep" aria-hidden="true">
        {member.photo ? (
          <img src={member.photo} alt="" className="h-full w-full object-cover" />
        ) : (
          <UserRound className="h-12 w-12" />
        )}
      </div>
      <div className="flex items-start gap-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-cream text-xs font-medium uppercase text-gold-deep" aria-hidden="true">{member.initial}</span>
        <div className="min-w-0">
          <h3 className="text-lg font-normal tracking-tight">{member.name}</h3>
          <p className="mt-1 text-sm font-medium text-gold-deep">{member.role}</p>
          {member.department && <p className="mt-1 text-xs uppercase tracking-[0.12em] text-muted">{member.department}</p>}
        </div>
      </div>

      {member.bio && <p className="mt-4 text-sm leading-relaxed text-muted">{member.bio}</p>}

      <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
        {member.experience && (
          <div>
            <dt className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-muted">
              <Briefcase aria-hidden="true" className="h-3.5 w-3.5 text-gold" />
              {t('ourteam:modal.experience')}
            </dt>
            <dd className="mt-1 text-ink">{member.experience}</dd>
          </div>
        )}
        {member.education && (
          <div>
            <dt className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-muted">
              <GraduationCap aria-hidden="true" className="h-3.5 w-3.5 text-gold" />
              {t('ourteam:modal.education')}
            </dt>
            <dd className="mt-1 text-ink">{member.education}</dd>
          </div>
        )}
        {member.joinYear && (
          <div>
            <dt className="text-xs font-medium uppercase tracking-[0.12em] text-muted">{t('ourteam:modal.since')}</dt>
            <dd className="mt-1 text-ink tabular-nums">{member.joinYear}</dd>
          </div>
        )}
      </dl>

      {member.expertise && member.expertise.length > 0 && (
        <div className="mt-4">
          <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-muted">
            <Sparkles aria-hidden="true" className="h-3.5 w-3.5 text-gold" />
            {t('ourteam:modal.expertise')}
          </p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {member.expertise.map((skill) => (
              <li key={skill} className="rounded-full border border-line px-3 py-1 text-xs text-ink">
                {skill}
              </li>
            ))}
          </ul>
        </div>
      )}
    </li>
  )
}

export default function OurTeamPage() {
  const { t } = useTranslation(['ourteam', 'common', 'data/team'])
  const team = getTeamData(t)
  const totalTeam = team.length
  const totalDepartments = getUniqueDepartments(team).length

  return (
    <>
      <section id="our-team-hero" aria-labelledby="our-team-hero-h" className="flex min-h-[100svh] flex-col justify-center bg-cream text-ink">
        <div className="wrap py-24 md:py-28">
          <p className="mb-8 inline-flex items-center gap-3 rounded-full border border-line bg-paper px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-gold-deep">
            <Users aria-hidden="true" className="h-4 w-4" />
            {t('ourteam:hero.badge')}
          </p>

          <h1 id="our-team-hero-h" className="max-w-[24ch] text-4xl font-normal leading-[1.1] tracking-[-0.04em] md:text-6xl">
            {t('ourteam:hero.titlePre')}{' '}
            <span className="text-gold-deep">{t('ourteam:hero.titleHighlight')}</span>
          </h1>

          <p className="mt-6 max-w-[62ch] text-base leading-relaxed text-muted md:text-lg">{t('ourteam:hero.desc')}</p>

          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted">
            <li className="flex items-center gap-2">
              <Users aria-hidden="true" className="h-4 w-4 text-gold-deep" />
              <span className="font-medium text-ink tabular-nums">{t('ourteam:hero.statMembers', { n: totalTeam })}</span>
            </li>
            <li className="flex items-center gap-2">
              <Briefcase aria-hidden="true" className="h-4 w-4 text-gold-deep" />
              <span className="font-medium text-ink tabular-nums">{t('ourteam:hero.statDepartments', { n: totalDepartments })}</span>
            </li>
            <li className="flex items-center gap-2">
              <Sparkles aria-hidden="true" className="h-4 w-4 text-gold-deep" />
              <span className="font-medium text-ink">{t('ourteam:hero.statExperience')}</span>
            </li>
          </ul>
        </div>
      </section>

      <Section id="team-values" index="01" eyebrow={t('ourteam:values.eyebrow')} title={`${t('ourteam:values.titlePre')} ${t('ourteam:values.titleHighlight')}`} tone="paper">
        <ul className="grid gap-4 md:grid-cols-3 md:gap-6">
          {(t('ourteam:values.items', { returnObjects: true }) as { title: string; desc: string }[]).map((value, index) => {
            const Icon = VALUE_ICONS[index % VALUE_ICONS.length]
            return (
              <li key={value.title} className="u-lift rounded-[var(--radius-card)] border border-line bg-paper p-6">
                <Icon aria-hidden="true" className="h-5 w-5 text-gold-deep" />
                <h3 className="mt-3 text-lg font-normal tracking-tight">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{value.desc}</p>
              </li>
            )
          })}
        </ul>
      </Section>

      <Section
        id="team-members"
        index="02"
        eyebrow={t('ourteam:grid.eyebrow')}
        title={`${t('ourteam:grid.titlePre')} ${t('ourteam:grid.titleHighlight')}`}
        lead={t('ourteam:grid.subtitle')}
        tone="cream"
        screens={2}
      >
        <ul className="grid gap-4 md:grid-cols-2 md:gap-6">
          {team.map((member) => (
            <MemberCard key={member.id} member={member} t={t} />
          ))}
        </ul>

      </Section>

      <Section
        id="team-contact"
        index="03"
        eyebrow={t('common:aboutJoinUs.about.badgeText')}
        title={`${t('common:aboutJoinUs.about.titleLine1')} ${t('common:aboutJoinUs.about.titleLine2')}`}
        lead={t('common:aboutJoinUs.about.description')}
        tone="ink"
      >
        <Button to="/contact" variant="secondary">{t('common:aboutJoinUs.about.primaryCtaText')}</Button>
      </Section>
    </>
  )
}
