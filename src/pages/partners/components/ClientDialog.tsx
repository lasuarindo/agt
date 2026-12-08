import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { Calendar, MapPin, Tag, X } from 'lucide-react'
import type { Client } from '@/entities/clients'

export interface ClientDialogCopy {
  verified: string
  category: string
  industry: string
  since: string
  location: string
  locationFallback: string
  about: string
  website: string
  contact?: string
  close: string
}

/**
 * One client record in a native `<dialog>`: focus trap, Escape and the backdrop
 * come from the platform. No stock photography; the monogram stands in.
 */
export function ClientDialog({
  client,
  categoryLabel,
  onClose,
  copy,
}: {
  client: Client
  categoryLabel: string
  onClose: () => void
  copy: ClientDialogCopy
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (!dialog.open) dialog.showModal()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  const rows = [
    { icon: Tag, label: copy.category, value: categoryLabel },
    { icon: Tag, label: copy.industry, value: client.industry },
    { icon: Calendar, label: copy.since, value: client.since || '—' },
    { icon: MapPin, label: copy.location, value: client.location && client.location !== '-' ? client.location : copy.locationFallback },
  ]

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="client-dialog-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto border border-line bg-paper p-0 text-ink backdrop:bg-ink/60"
    >
      <div className="flex items-start justify-between gap-4 border-b border-line p-6 md:p-8">
        <div className="flex min-w-0 items-start gap-4">
          <span
            aria-hidden="true"
            className="flex h-14 w-14 shrink-0 items-center justify-center border border-gold/40 text-xl font-medium text-gold-deep"
          >
            {client.name.charAt(0)}
          </span>
          <div className="min-w-0">
            <p className="text-[0.625rem] font-medium uppercase tracking-[0.16em] text-gold-deep">
              {copy.verified}
            </p>
            <h2 id="client-dialog-title" className="mt-1 truncate text-2xl tracking-tight md:text-3xl">
              {client.name}
            </h2>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label={copy.close}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-line text-muted transition-colors hover:border-gold hover:text-ink"
        >
          <X aria-hidden="true" className="h-5 w-5" />
        </button>
      </div>

      <div className="p-6 md:p-8">
        <dl className="grid gap-px border border-line bg-line sm:grid-cols-2">
          {rows.map(({ icon: Icon, label, value }) => (
            <div key={label} className="bg-paper p-4">
              <dt className="flex items-center gap-2 text-[0.625rem] font-medium uppercase tracking-[0.14em] text-muted">
                <Icon aria-hidden="true" className="h-3.5 w-3.5 text-gold-deep" />
                {label}
              </dt>
              <dd className="mt-2 text-sm">{value}</dd>
            </div>
          ))}
        </dl>

        {client.description && (
          <div className="mt-6">
            <h3 className="text-[0.625rem] font-medium uppercase tracking-[0.16em] text-gold-deep">
              {copy.about}
            </h3>
            <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-muted md:text-base">
              {client.description}
            </p>
          </div>
        )}

        <div className="mt-8 flex flex-wrap gap-3 border-t border-line pt-6">
          {copy.contact && (
            <Link
              to="/contact"
              className="u-step inline-flex min-h-12 items-center justify-center rounded-[var(--radius-card)] bg-ink px-6 py-3 text-sm font-medium text-paper hover:bg-gold-deep"
            >
              {copy.contact}
            </Link>
          )}
          {client.website && (
            <a
              href={client.website}
              target="_blank"
              rel="noopener noreferrer"
              className="u-step inline-flex min-h-12 items-center justify-center rounded-[var(--radius-card)] border border-line px-6 py-3 text-sm font-medium hover:border-gold hover:bg-cream"
            >
              {copy.website}
            </a>
          )}
        </div>
      </div>
    </dialog>
  )
}
