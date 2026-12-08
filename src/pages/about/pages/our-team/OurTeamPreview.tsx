import { useTranslation } from 'react-i18next'
import { getTeamData } from '@/entities/team'
import { MemberProfile, type MemberLayoutVariant } from '@/pages/about/pages/our-team/MemberProfile'
import { MemberWall } from '@/pages/about/pages/our-team/MemberWall'

type PreviewOption = { id: MemberLayoutVariant | 'wall'; label: string; note: string }

const OPTIONS: PreviewOption[] = [
  { id: 'row', label: 'A · Ledger row', note: 'Portrait left, full profile beside it.' },
  { id: 'grid', label: 'B · Portrait grid', note: 'Two columns, large portrait, clamped bio.' },
  { id: 'stamp', label: 'C · Stamp card', note: 'Bordered card with a department header and square mark.' },
  { id: 'portrait', label: 'D · Portrait wall', note: 'Portrait-led, light detail: name, role, department, two-line bio.' },
  { id: 'overlap', label: 'E · Overlap plate', note: 'Name plate overlaps the portrait; footer carries department and year.' },
  { id: 'poster', label: 'F · Poster', note: 'Tall portrait, oversized name below, department on the right.' },
  { id: 'split', label: 'G · Split card', note: 'Bordered card with a small portrait and a monogram watermark.' },
  { id: 'compact', label: 'H · Compact poster', note: 'Poster type with a small mark, four across on wide screens.' },
  { id: 'wall', label: 'I · Poster wall', note: 'Four across; hover teases more, click opens the detail dialog.' },
]

function listClass(layout: MemberLayoutVariant): string {
  if (layout === 'portrait' || layout === 'compact') return 'mt-4 grid gap-8 sm:grid-cols-2 lg:grid-cols-4'
  if (layout === 'row' || layout === 'stamp') return 'mt-4 border-t border-line'
  return 'mt-4 grid gap-8 md:grid-cols-2'
}

/** Dev-only comparison page for the team member layouts; not linked from the site. */
export default function OurTeamPreview() {
  const { t } = useTranslation(['ourteam', 'data/team'])
  const team = getTeamData(t)

  return (
    <div className="min-h-screen bg-cream text-ink">
      <div className="wrap py-16">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-gold-deep">Dev preview</p>
        <h1 className="mt-3 text-3xl tracking-tight md:text-4xl">Our team member layouts</h1>
        <p className="mt-2 max-w-[60ch] text-muted">
          Same real team data in nine compositions. Approve one and it becomes the page layout.
        </p>

        {OPTIONS.map((option) => {
          if (option.id === 'wall') {
            return (
              <section key={option.id} className="mt-12">
                <h2 className="text-lg font-medium tracking-tight">{option.label}</h2>
                <p className="mt-1 text-sm text-muted">{option.note}</p>
                <div className="mt-4">
                  <MemberWall team={team} t={t} />
                </div>
              </section>
            )
          }

          const layout = option.id

          return (
            <section key={option.id} className="mt-12">
              <h2 className="text-lg font-medium tracking-tight">{option.label}</h2>
              <p className="mt-1 text-sm text-muted">{option.note}</p>

              <ul className={listClass(layout)}>
                {team.map((member) => (
                  <MemberProfile key={member.id} member={member} t={t} variant={layout} />
                ))}
              </ul>
            </section>
          )
        })}
      </div>
    </div>
  )
}
