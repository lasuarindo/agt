import { useTranslation } from 'react-i18next'
import type { Client } from '@/entities/clients'
import { getClientCategoryLabel } from '@/entities/clients'

/** One client tile: monogram or real logo, name, category, industry. */
export default function ClientCard({ client, onClick }: { client: Client; onClick: () => void }) {
  const { t } = useTranslation('ourclients')

  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex h-full w-full flex-col border border-line bg-paper text-left transition-colors duration-200 hover:bg-cream"
    >
      <span className="flex h-24 items-center justify-center border-b border-line bg-cream px-6 transition-colors duration-200 group-hover:bg-paper">
        {client.logo ? (
          <img
            src={client.logo}
            alt={client.name}
            decoding="async"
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
      </span>
    </button>
  )
}
