import { useTranslation } from 'react-i18next'
import type { Client } from '@/entities/clients'

/** One client as a compact ledger tile; the whole tile opens the record. */
export function ClientCard({ client, onClick }: { client: Client; onClick: () => void }) {
  const { t } = useTranslation('partners')

  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex h-full w-full flex-col items-start gap-4 bg-paper p-5 text-left transition-colors duration-200 hover:bg-cream"
    >
      <span
        aria-hidden="true"
        className="flex h-12 w-12 items-center justify-center border border-gold/40 text-lg font-medium text-gold-deep"
      >
        {client.name.charAt(0)}
      </span>

      <span className="min-w-0 w-full">
        <span className="block truncate text-base font-medium tracking-tight transition-colors group-hover:text-gold-deep">
          {client.name}
        </span>
        <span className="mt-1 block truncate text-xs uppercase tracking-[0.12em] text-muted">
          {client.industry}
        </span>
        <span className="mt-3 block text-[0.625rem] uppercase tracking-[0.14em] text-gold-deep">
          {t('clients.since')} {client.since}
        </span>
      </span>
    </button>
  )
}
