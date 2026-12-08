import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ArrowUpRight } from 'lucide-react'
import { getClientCategoryLabel, type Client } from '@/entities/clients'

/**
 * One client in the brand list: mark (real logo or monogram), category, name,
 * industry, and a footline with the join year and an outbound cue. The whole
 * tile opens the record.
 */
export function ClientCard({ client, onClick }: { client: Client; onClick: () => void }) {
  const { t } = useTranslation('partners')
  const [logoFailed, setLogoFailed] = useState(false)
  const hasSince = Boolean(client.since && client.since !== '-')

  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex h-full w-full flex-col justify-between gap-6 bg-paper p-5 text-left transition-colors duration-200 hover:bg-cream"
    >
      <span className="flex items-start justify-between gap-3">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-gold/40 bg-cream text-lg font-medium text-gold-deep">
          {client.logo && !logoFailed ? (
            <img
              src={client.logo}
              alt={client.name}
              decoding="async"
              onError={() => setLogoFailed(true)}
              className="max-h-8 max-w-10 object-contain opacity-70 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
            />
          ) : (
            <span aria-hidden="true">{client.name.charAt(0)}</span>
          )}
        </span>

        <span className="text-right text-[0.625rem] font-medium uppercase tracking-[0.14em] text-gold-deep">
          {getClientCategoryLabel(client.category, t)}
        </span>
      </span>

      <span className="min-w-0 w-full">
        <span className="block truncate text-base font-medium tracking-tight transition-colors group-hover:text-gold-deep">
          {client.name}
        </span>
        <span className="mt-1 block truncate text-xs uppercase tracking-[0.12em] text-muted">
          {client.industry}
        </span>

        <span className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-3">
          <span className="text-[0.625rem] uppercase tracking-[0.14em] text-muted">
            {hasSince && (
              <>
                {t('clients.since')}{' '}
                <span className="tabular-nums text-gold-deep">{client.since}</span>
              </>
            )}
          </span>
          <ArrowUpRight
            aria-hidden="true"
            className="h-3.5 w-3.5 shrink-0 text-gold-deep transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </span>
      </span>
    </button>
  )
}
