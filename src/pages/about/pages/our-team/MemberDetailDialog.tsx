import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import type { TFunction } from 'i18next'
import type { TeamMember } from '@/entities/team'

/** One native dialog for the whole wall; Escape, backdrop and close all work. */
export function MemberDetailDialog({
  member,
  onClose,
  t,
}: {
  member: TeamMember | null
  onClose: () => void
  t: TFunction
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (member && !dialog.open) dialog.showModal()
    if (!member && dialog.open) dialog.close()
  }, [member])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="member-detail-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) dialogRef.current?.close()
      }}
      className="m-auto w-[min(42rem,calc(100vw-2rem))] max-w-[calc(100vw-2rem)] border border-line bg-paper p-0 text-ink backdrop:bg-ink/40"
    >
      {member && (
        <div className="p-6 md:p-8">
          <div className="flex items-start justify-between gap-6">
            <div className="flex items-start gap-4">
              <div
                aria-hidden="true"
                className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden border border-line bg-cream text-2xl text-gold-deep"
              >
                {member.photo ? (
                  <img src={member.photo} alt="" className="h-full w-full object-cover" />
                ) : (
                  member.initial
                )}
              </div>
              <div className="min-w-0">
                <h3 id="member-detail-title" className="text-2xl font-normal tracking-tight">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-gold-deep">{member.role}</p>
                {member.department && (
                  <p className="mt-1 text-[0.625rem] font-medium uppercase tracking-[0.12em] text-muted">
                    {member.department}
                  </p>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label={t('ourteam:modal.close')}
              className="flex h-11 w-11 shrink-0 items-center justify-center border border-line text-ink transition-colors hover:border-gold hover:bg-cream"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>

          {member.bio && <p className="mt-5 text-sm leading-relaxed text-muted md:text-base">{member.bio}</p>}

          <dl className="mt-6 border-t border-line">
            {member.experience && (
              <div className="grid gap-1 border-b border-line py-3 sm:grid-cols-[9rem_1fr] sm:gap-4">
                <dt className="text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-gold-deep">
                  {t('ourteam:modal.experience')}
                </dt>
                <dd className="text-sm text-muted">{member.experience}</dd>
              </div>
            )}
            {member.education && (
              <div className="grid gap-1 border-b border-line py-3 sm:grid-cols-[9rem_1fr] sm:gap-4">
                <dt className="text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-gold-deep">
                  {t('ourteam:modal.education')}
                </dt>
                <dd className="text-sm text-muted">{member.education}</dd>
              </div>
            )}
            {member.joinYear && (
              <div className="grid gap-1 border-b border-line py-3 sm:grid-cols-[9rem_1fr] sm:gap-4">
                <dt className="text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-gold-deep">
                  {t('ourteam:modal.since')}
                </dt>
                <dd className="text-sm tabular-nums text-muted">{member.joinYear}</dd>
              </div>
            )}
          </dl>

          {member.expertise && member.expertise.length > 0 && (
            <div className="mt-5">
              <p className="text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-gold-deep">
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
          )}
        </div>
      )}
    </dialog>
  )
}
