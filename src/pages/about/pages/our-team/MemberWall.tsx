import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import type { TFunction } from 'i18next'
import type { TeamMember } from '@/entities/team'
import { MemberDetailDialog } from '@/pages/about/pages/our-team/MemberDetailDialog'
import { MemberPortrait } from '@/pages/about/pages/our-team/MemberProfile'

/**
 * Poster wall: compact four-across grid. The tile always shows name and role;
 * hover/focus adds a visual teaser over the portrait, and the whole tile is a
 * button that opens the detail dialog (so touch and keyboard never depend on
 * hover).
 */
export function MemberWall({ team, t }: { team: TeamMember[]; t: TFunction }) {
  const [selected, setSelected] = useState<TeamMember | null>(null)

  return (
    <>
      <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {team.map((member) => (
          <li key={member.id} className="group">
            <button
              type="button"
              onClick={() => setSelected(member)}
              aria-label={`${member.name} - ${member.role}`}
              className="block w-full text-left"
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
                  <span className="mt-1 flex items-center gap-1 text-sm font-medium text-ink">
                    {t('ourteam:grid.viewDetail')}
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 text-gold-deep" />
                  </span>
                </span>
              </span>

              <span className="mt-3 block text-lg font-normal tracking-tight transition-colors duration-300 group-hover:text-gold-deep">
                {member.name}
              </span>
              <span className="mt-0.5 block text-sm font-medium text-gold-deep">{member.role}</span>
            </button>
          </li>
        ))}
      </ul>

      <MemberDetailDialog member={selected} onClose={() => setSelected(null)} t={t} />
    </>
  )
}
