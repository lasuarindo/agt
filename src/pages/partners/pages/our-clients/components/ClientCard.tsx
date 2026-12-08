import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ArrowUpRight } from 'lucide-react'
import { getClientCategoryLabel, type Client } from '@/entities/clients'

/**
 * One client tile: mark (real logo or monogram), name, category, industry, and
 * the detail cue. The whole tile opens the record.
 */
export default function ClientCard({ client, onClick }: { client: Client; onClick: () => void }) {
  const { t } = useTranslation('ourclients')
  const [logoFailed, setLogoFailed] = useState(false)

  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex h-full w-full flex-col border border-line bg-paper text-left transition-colors duration-200 hover:bg-cream"
    >
      <span className="flex h-24 items-center justify-center border-b border-line bg-cream px-6 transition-colors duration-200 group-hover:bg-paper">
        {client.logo && !logoFailed ? (
          <img
            src={client.logo}
            alt={client.name}
            decoding="async"
            onError={() => setLogoFailed(true)}
            className="max-h-12 max-w-[8rem] object-contain opacity-70 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
          />
        ) : (
          <span aria-hidden="true" className="text-2xl font-medium tracking-tight text-gold-deep">
            {client.name.charAt(0)}
          </span>
        )}
      </span>

      <span className="flex flex-1 flex-col p-4">
        <span className="block truncate text-sm font-medium tracking-tight transition-colors group-hover:text-gold-deep md:text-base">
          {client.name}
        </span>
        <span className="mt-1 block text-[0.625rem] uppercase tracking-[0.14em] text-gold-deep">
          {getClientCategoryLabel(client.category, t)}
        </span>
        <span className="mt-2 block truncate text-xs text-muted">{client.industry}</span>

        <span className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-3 text-[0.625rem] uppercase tracking-[0.12em] text-muted">
          {t('grid.viewDetail')}
          <ArrowUpRight
            aria-hidden="true"
            className="h-3.5 w-3.5 shrink-0 text-gold-deep transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </span>
      </span>
    </button>
  )
}
