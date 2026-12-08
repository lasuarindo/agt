import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { getClientCategoryLabel, type Client } from '@/entities/clients'

/**
 * One client in the partners preview: mark (real logo or monogram), category,
 * name, industry, and join year. Static by design; the full record opens on the
 * Our Clients page.
 */
export function ClientCard({ client }: { client: Client }) {
  const { t } = useTranslation('partners')
  const [logoFailed, setLogoFailed] = useState(false)
  const hasSince = Boolean(client.since && client.since !== '-')

  return (
    <article className="flex h-full flex-col justify-between gap-6 bg-paper p-5">
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-gold/40 bg-cream text-lg font-medium text-gold-deep">
          {client.logo && !logoFailed ? (
            <img
              src={client.logo}
              alt={client.name}
              decoding="async"
              onError={() => setLogoFailed(true)}
              className="max-h-8 max-w-10 object-contain opacity-70 grayscale"
            />
          ) : (
            <span aria-hidden="true">{client.name.charAt(0)}</span>
          )}
        </span>

        <span className="text-right text-[0.625rem] font-medium uppercase tracking-[0.14em] text-gold-deep">
          {getClientCategoryLabel(client.category, t)}
        </span>
      </div>

      <div className="min-w-0">
        <h3 className="truncate text-base font-medium tracking-tight">{client.name}</h3>
        <p className="mt-1 truncate text-xs uppercase tracking-[0.12em] text-muted">{client.industry}</p>

        {hasSince && (
          <p className="mt-4 border-t border-line pt-3 text-[0.625rem] uppercase tracking-[0.14em] text-muted">
            {t('clients.since')}{' '}
            <span className="tabular-nums text-gold-deep">{client.since}</span>
          </p>
        )}
      </div>
    </article>
  )
}
