import { Briefcase, Heart, Sparkles, Target, Users, Zap } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { getTeamData, getUniqueDepartments } from '@/entities/team'
import { Button } from '@/shared/ui/Button'
import { Section } from '@/shared/ui/Section'
import { MemberProfile, type MemberLayoutVariant } from '@/pages/about/pages/our-team/MemberProfile'
import { MemberWall } from '@/pages/about/pages/our-team/MemberWall'

/**
 * `/about/our-team` - standalone page (not an anchor), built with
 * `Section`/`Button`/tokens. Richer detail than the `/about` people summary:
 * full profile per member (bio, experience, education, expertise, join year),
 * team values, stats. No filters, no modals, no scroll reveals. `ourteam`
 * i18n namespace + `data/team`. Icon placeholders; `TeamMember.photo` slot.
 */
const VALUE_ICONS = [Heart, Zap, Target] as const

/** Approved member layout; variants live on the dev preview. */
const MEMBER_LAYOUT: MemberLayoutVariant | 'wall' = 'wall'

export default function OurTeamPage() {
  const { t } = useTranslation(['ourteam', 'common', 'data/team'])
  const team = getTeamData(t)
  const totalTeam = team.length
  const totalDepartments = getUniqueDepartments(team).length
  const values = t('ourteam:values.items', { returnObjects: true }) as { title: string; desc: string }[]

  return (
    <>
      <section id="our-team-hero" aria-labelledby="our-team-hero-h" className="relative overflow-hidden bg-cream text-ink">
        <div className="wrap py-24 md:py-28">
          <div className="mb-8 flex items-center gap-3">
            <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-gold-deep">
              <Users aria-hidden="true" className="h-4 w-4" />
              {t('ourteam:hero.badge')}
            </span>
            <span aria-hidden="true" className="h-px w-16 bg-line md:w-24" />
          </div>

          <h1 id="our-team-hero-h" className="max-w-[24ch] text-4xl font-normal leading-[1.1] tracking-[-0.04em] md:text-6xl">
            {t('ourteam:hero.titlePre')}{' '}
            <span className="text-gold-deep">{t('ourteam:hero.titleHighlight')}</span>
          </h1>

          <p className="mt-6 max-w-[62ch] text-base leading-relaxed text-muted md:text-lg">{t('ourteam:hero.desc')}</p>

          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-4 text-sm text-muted">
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

      <Section
        id="team-values"
        rule="short"
        eyebrow={t('ourteam:values.eyebrow')}
        title={`${t('ourteam:values.titlePre')} ${t('ourteam:values.titleHighlight')}`}
        tone="paper"
      >
        <ul className="grid border-t border-line md:grid-cols-3">
          {values.map((value, index) => {
            const Icon = VALUE_ICONS[index % VALUE_ICONS.length]
            return (
              <li
                key={value.title}
                className="border-b border-line py-6 md:border-b-0 md:border-l md:px-6 md:first:border-l-0 md:first:pl-0 md:last:pr-0"
              >
                <Icon aria-hidden="true" className="h-5 w-5 stroke-1 text-gold-deep" />
                <h3 className="mt-3 text-lg font-normal tracking-tight">{value.title}</h3>
                <p className="mt-2 max-w-[34ch] text-sm leading-relaxed text-muted">{value.desc}</p>
              </li>
            )
          })}
        </ul>
      </Section>

      <Section
        id="team-members"
        rule="short"
        eyebrow={t('ourteam:grid.eyebrow')}
        title={`${t('ourteam:grid.titlePre')} ${t('ourteam:grid.titleHighlight')}`}
        lead={t('ourteam:grid.subtitle')}
        tone="cream"
      >
        {MEMBER_LAYOUT === 'wall' ? (
          <MemberWall team={team} t={t} />
        ) : (
          <ul className="border-t border-line">
            {team.map((member) => (
              <MemberProfile key={member.id} member={member} t={t} variant={MEMBER_LAYOUT} />
            ))}
          </ul>
        )}
      </Section>

      <Section
        id="team-contact"
        rule="short"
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
