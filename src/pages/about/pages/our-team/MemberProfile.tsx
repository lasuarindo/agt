import { Briefcase, GraduationCap, Sparkles } from 'lucide-react'
import type { TFunction } from 'i18next'
import type { TeamMember } from '@/entities/team'

export type MemberLayoutVariant = 'row' | 'grid' | 'stamp' | 'portrait' | 'overlap' | 'poster' | 'split' | 'compact'

export function MemberPortrait({
  member,
  className = '',
  monogramClassName = 'text-[clamp(2rem,5vw,4rem)]',
}: {
  member: TeamMember
  className?: string
  monogramClassName?: string
}) {
  const monogram =
    member.initial ??
    member.name
      .split(/\s+/)
      .map((word) => word[0])
      .slice(0, 2)
      .join('')

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden border border-line bg-cream text-gold-deep ${className}`}
      aria-hidden="true"
    >
      {member.photo ? (
        <img src={member.photo} alt="" className="h-full w-full object-cover" />
      ) : (
        <>
          <span className={`font-normal leading-none tracking-[-0.04em] text-gold-deep/60 ${monogramClassName}`}>
            {monogram}
          </span>
          <span className="pointer-events-none absolute inset-2 border border-line/70" />
          <span className="pointer-events-none absolute bottom-2 right-2 h-1.5 w-1.5 rotate-45 bg-gold" />
        </>
      )}
    </div>
  )
}

function Meta({ member, t, className = '' }: { member: TeamMember; t: TFunction; className?: string }) {
  return (
    <dl className={`flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-4 text-sm ${className}`}>
      {member.experience && (
        <div>
          <dt className="flex items-center gap-2 text-[0.625rem] font-medium uppercase tracking-[0.12em] text-muted">
            <Briefcase aria-hidden="true" className="h-3.5 w-3.5 text-gold" />
            {t('ourteam:modal.experience')}
          </dt>
          <dd className="mt-1 text-ink">{member.experience}</dd>
        </div>
      )}
      {member.education && (
        <div>
          <dt className="flex items-center gap-2 text-[0.625rem] font-medium uppercase tracking-[0.12em] text-muted">
            <GraduationCap aria-hidden="true" className="h-3.5 w-3.5 text-gold" />
            {t('ourteam:modal.education')}
          </dt>
          <dd className="mt-1 text-ink">{member.education}</dd>
        </div>
      )}
      {member.joinYear && (
        <div>
          <dt className="text-[0.625rem] font-medium uppercase tracking-[0.12em] text-muted">
            {t('ourteam:modal.since')}
          </dt>
          <dd className="mt-1 text-ink tabular-nums">{member.joinYear}</dd>
        </div>
      )}
    </dl>
  )
}

function Expertise({ member, t, className = '' }: { member: TeamMember; t: TFunction; className?: string }) {
  if (!member.expertise || member.expertise.length === 0) return null

  return (
    <div className={className}>
      <p className="flex items-center gap-2 text-[0.625rem] font-medium uppercase tracking-[0.12em] text-muted">
        <Sparkles aria-hidden="true" className="h-3.5 w-3.5 text-gold" />
        {t('ourteam:modal.expertise')}
      </p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {member.expertise.map((skill) => (
          <li key={skill} className="border border-line px-2.5 py-1 text-xs text-ink">
            {skill}
          </li>
        ))}
      </ul>
    </div>
  )
}

/** One member profile in three layouts; content is identical, composition is not. */
export function MemberProfile({
  member,
  t,
  variant = 'row',
}: {
  member: TeamMember
  t: TFunction
  variant?: MemberLayoutVariant
}) {
  if (variant === 'compact') {
    return (
      <li className="group border-t border-line pt-5">
        <MemberPortrait member={member} className="h-16 w-16" monogramClassName="text-lg" />

        <h3 className="mt-4 text-xl font-normal leading-[1.1] tracking-[-0.02em] transition-colors duration-300 group-hover:text-gold-deep md:text-2xl">
          {member.name}
        </h3>
        <p className="mt-1 text-sm font-medium text-gold-deep">{member.role}</p>
        <p className="mt-2 text-[0.625rem] font-medium uppercase tracking-[0.14em] text-muted">
          {member.department}
          {member.joinYear ? ` · ${member.joinYear}` : ''}
        </p>
      </li>
    )
  }

  if (variant === 'overlap') {
    return (
      <li className="group">
        <div className="relative">
          <MemberPortrait member={member} className="aspect-[4/5] w-full" />
          <div className="relative -mt-12 ml-4 mr-0 border border-line bg-cream p-4 md:p-5">
            <h3 className="text-xl font-normal tracking-tight">{member.name}</h3>
            <p className="mt-1 text-sm font-medium text-gold-deep">{member.role}</p>
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between gap-4 text-[0.625rem] font-medium uppercase tracking-[0.14em] text-muted">
          <span>{member.department}</span>
          {member.joinYear && (
            <span className="tabular-nums">
              {t('ourteam:modal.since')} {member.joinYear}
            </span>
          )}
        </div>
      </li>
    )
  }

  if (variant === 'poster') {
    return (
      <li className="group">
        <MemberPortrait member={member} className="aspect-[3/4] w-full" />
        <div className="mt-4 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h3 className="text-2xl font-normal leading-[1.05] tracking-[-0.03em] md:text-3xl">{member.name}</h3>
            <p className="mt-1 text-sm font-medium text-gold-deep">{member.role}</p>
          </div>
          <span className="shrink-0 text-[0.625rem] font-medium uppercase tracking-[0.14em] text-muted">
            {member.department}
          </span>
        </div>
      </li>
    )
  }

  if (variant === 'split') {
    return (
      <li className="relative overflow-hidden border border-line bg-paper p-5 md:p-6">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-2 -top-6 text-[7rem] font-normal leading-none tracking-[-0.04em] text-gold/10"
        >
          {member.initial}
        </span>

        <div className="relative flex gap-5">
          <MemberPortrait member={member} className="aspect-[4/5] w-20 shrink-0 md:w-24" />
          <div className="min-w-0">
            <h3 className="text-xl font-normal tracking-tight">{member.name}</h3>
            <p className="mt-1 text-sm font-medium text-gold-deep">{member.role}</p>
            <p className="mt-2 text-[0.625rem] font-medium uppercase tracking-[0.12em] text-muted">{member.department}</p>
            {member.bio && <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted">{member.bio}</p>}
          </div>
        </div>
      </li>
    )
  }

  if (variant === 'portrait') {
    return (
      <li className="group">
        <MemberPortrait member={member} className="aspect-[4/5] w-full transition-colors duration-300 group-hover:border-gold" />

        <div className="mt-4 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-lg font-normal tracking-tight">{member.name}</h3>
            <p className="mt-0.5 truncate text-sm font-medium text-gold-deep">{member.role}</p>
          </div>
          {member.department && (
            <span className="shrink-0 text-[0.625rem] font-medium uppercase tracking-[0.12em] text-muted">
              {member.department}
            </span>
          )}
        </div>

        {member.bio && <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{member.bio}</p>}

        {member.joinYear && (
          <p className="mt-2 text-[0.625rem] font-medium uppercase tracking-[0.14em] text-muted tabular-nums">
            {t('ourteam:modal.since')} {member.joinYear}
          </p>
        )}
      </li>
    )
  }

  if (variant === 'grid') {
    return (
      <li className="border-t border-line pt-6">
        <MemberPortrait member={member} className="aspect-[4/3] w-full" />

        <div className="mt-4 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-xl font-normal tracking-tight">{member.name}</h3>
            <p className="mt-1 text-sm font-medium text-gold-deep">{member.role}</p>
          </div>
          {member.department && (
            <span className="shrink-0 border border-line px-2 py-0.5 text-[0.625rem] font-medium uppercase tracking-[0.12em] text-muted">
              {member.department}
            </span>
          )}
        </div>

        {member.bio && <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">{member.bio}</p>}

        <Meta member={member} t={t} className="mt-4" />
        <Expertise member={member} t={t} className="mt-3" />
      </li>
    )
  }

  if (variant === 'stamp') {
    return (
      <li className="border border-line bg-paper p-6">
        <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
          <span className="text-[0.625rem] font-medium uppercase tracking-[0.16em] text-gold-deep">
            {member.department ?? 'Team'}
          </span>
          {member.joinYear && (
            <span className="text-[0.625rem] font-medium uppercase tracking-[0.14em] text-muted tabular-nums">
              {t('ourteam:modal.since')} {member.joinYear}
            </span>
          )}
        </div>

        <div className="mt-5 flex items-start gap-5">
          <MemberPortrait member={member} className="aspect-square w-20 shrink-0" />
          <div className="min-w-0">
            <h3 className="text-xl font-normal tracking-tight">{member.name}</h3>
            <p className="mt-1 text-sm font-medium text-gold-deep">{member.role}</p>
          </div>
        </div>

        {member.bio && <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-muted">{member.bio}</p>}

        <Meta member={member} t={t} className="mt-4" />
        <Expertise member={member} t={t} className="mt-3" />
      </li>
    )
  }

  return (
    <li className="grid gap-5 border-b border-line py-8 md:grid-cols-[9rem_1fr] md:gap-8">
      <MemberPortrait member={member} className="aspect-[4/5] w-full max-w-[9rem]" />

      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <h3 className="text-2xl font-normal tracking-tight md:text-3xl">{member.name}</h3>
          <p className="text-sm font-medium text-gold-deep">{member.role}</p>
          {member.department && (
            <span className="border border-line px-2 py-0.5 text-[0.625rem] font-medium uppercase tracking-[0.12em] text-muted">
              {member.department}
            </span>
          )}
        </div>

        {member.bio && (
          <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-muted md:text-base">{member.bio}</p>
        )}

        <Meta member={member} t={t} className="mt-5" />
        <Expertise member={member} t={t} className="mt-4" />
      </div>
    </li>
  )
}
