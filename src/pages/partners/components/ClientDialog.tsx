import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { ArrowUpRight, MapPin, Tag, X } from 'lucide-react'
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
 * One client record in a native `<dialog>`: identity on the dark rail, the
 * detail ledger on paper. Focus trap, Escape and the backdrop come from the
 * platform. Real logo when it exists, monogram otherwise; no stock imagery.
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
  const [logoFailed, setLogoFailed] = useState(false)
  const hasSince = Boolean(client.since && client.since !== '-')
  const hasActions = Boolean(copy.contact || client.website)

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
    {
      icon: MapPin,
      label: copy.location,
      value: client.location && client.location !== '-' ? client.location : copy.locationFallback,
    },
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
      className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto border border-line bg-paper p-0 text-ink backdrop:bg-ink/60"
    >
      <div className="relative grid md:grid-cols-[19rem_1fr]">
        <button
          type="button"
          onClick={onClose}
          aria-label={copy.close}
          className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center border border-line bg-paper text-muted transition-colors hover:border-gold hover:text-ink"
        >
          <X aria-hidden="true" className="h-5 w-5" />
        </button>

        {/* Identity rail */}
        <aside className="flex flex-col border-b border-sand/20 bg-ink-soft p-6 pr-16 text-paper md:border-b-0 md:border-r md:p-8 md:pr-8">
          <span className="inline-flex items-center gap-2 text-[0.625rem] font-medium uppercase tracking-[0.16em] text-sand">
            <span className="inline-flex h-6 items-center border border-sand/40 px-2 tabular-nums">AG</span>
            {copy.verified}
          </span>

          <span className="mt-10 flex h-20 w-20 items-center justify-center border border-sand/40 bg-ink">
            {client.logo && !logoFailed ? (
              <img
                src={client.logo}
                alt={client.name}
                decoding="async"
                onError={() => setLogoFailed(true)}
                className="max-h-12 max-w-14 object-contain"
              />
            ) : (
              <span aria-hidden="true" className="text-2xl font-medium tracking-tight text-sand">
                {client.name.charAt(0)}
              </span>
            )}
          </span>

          <h2 id="client-dialog-title" className="mt-6 text-2xl tracking-tight md:text-3xl">
            {client.name}
          </h2>
          <p className="mt-2 text-[0.625rem] font-medium uppercase tracking-[0.16em] text-sand">
            {categoryLabel}
          </p>

          {hasSince && (
            <div className="mt-auto pt-10">
              <p className="text-[0.625rem] font-medium uppercase tracking-[0.14em] text-paper/50">
                {copy.since}
              </p>
              <p className="mt-1 text-3xl font-normal tabular-nums tracking-tight text-sand">
                {client.since}
              </p>
            </div>
          )}
        </aside>

        {/* Record */}
        <div className="p-6 md:p-8">
          <dl className="border-t border-line">
            {rows.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="grid grid-cols-[7.5rem_1fr] items-baseline gap-4 border-b border-line py-3"
              >
                <dt className="flex items-center gap-2 text-[0.625rem] font-medium uppercase tracking-[0.14em] text-muted">
                  <Icon aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-gold-deep" />
                  {label}
                </dt>
                <dd className="min-w-0 text-sm">{value}</dd>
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

          {hasActions && (
            <div className="mt-8 flex flex-wrap gap-3 border-t border-line pt-6">
              {copy.contact && (
                <Link
                  to="/contact"
                  className="u-step inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-card)] bg-ink px-6 py-3 text-sm font-medium text-paper hover:bg-gold-deep"
                >
                  {copy.contact}
                </Link>
              )}
              {client.website && (
                <a
                  href={client.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="u-step inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-card)] border border-line px-6 py-3 text-sm font-medium hover:border-gold hover:bg-cream"
                >
                  {copy.website}
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-gold-deep" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </dialog>
  )
}
