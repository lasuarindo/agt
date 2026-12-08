import { useState } from 'react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { ArrowUpRight } from 'lucide-react'
import {
  filterClientsByCategory,
  getClientCategories,
  getClientCategoryLabel,
  getClientsData,
  getUniqueClientCategories,
  type Client,
  type ClientCategory,
} from '@/entities/clients'
import { ClientCard } from '@/pages/partners/components/ClientCard'
import { ClientDialog } from '@/pages/partners/components/ClientDialog'
import { Section } from '@/shared/ui/Section'

/**
 * Client proof on `/partners`: filter, real records, four facts, one link to the
 * full list. Client data comes from the entity; nothing is typed into JSX.
 */
export default function ClientsSection() {
  const { t } = useTranslation(['partners', 'common'])
  const [activeFilter, setActiveFilter] = useState<string>('all')
  const [selectedClient, setSelectedClient] = useState<Client | null>(null)

  const clients = getClientsData(t)
  const categories = new Set(getUniqueClientCategories(clients))
  const categoryData = getClientCategories(t).filter((c) => c.id === 'all' || categories.has(c.id))
  const filteredClients = filterClientsByCategory(clients, activeFilter as ClientCategory | 'all')
  const countFor = (id: string) =>
    id === 'all' ? clients.length : clients.filter((client) => client.category === id).length

  const stats = [
    { value: t('partners:clients.stat1Value'), label: t('partners:clients.stat1Label') },
    { value: t('partners:clients.stat2Value'), label: t('partners:clients.stat2Label') },
    { value: t('partners:clients.stat3Value'), label: t('partners:clients.stat3Label') },
    { value: t('partners:clients.stat4Value'), label: t('partners:clients.stat4Label') },
  ]

  return (
    <Section
      id="clients"
      eyebrow={t('partners:clients.badge')}
      title={`${t('partners:clients.titlePre')} ${t('partners:clients.titleHighlight')}`}
      lead={t('partners:clients.subtitle')}
      tone="cream"
    >
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t('partners:clients.badge')}>
        {categoryData.map((filter) => {
          const active = activeFilter === filter.id
          return (
            <button
              key={filter.id}
              type="button"
              aria-pressed={active}
              onClick={() => setActiveFilter(filter.id)}
              className={`inline-flex min-h-11 items-center rounded-[var(--radius-card)] border px-4 py-2 text-sm transition-colors duration-200 ${
                active
                  ? 'border-ink bg-ink text-paper'
                  : 'border-line bg-paper text-muted hover:border-gold hover:text-ink'
              }`}
            >
              {filter.label}
              <span className={`ml-2 text-xs tabular-nums ${active ? 'text-paper/60' : 'text-muted'}`}>
                {countFor(filter.id)}
              </span>
            </button>
          )
        })}
      </div>

      <ul className="mt-6 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {filteredClients.map((client) => (
          <li key={client.id}>
            <ClientCard client={client} onClick={() => setSelectedClient(client)} />
          </li>
        ))}
      </ul>

      <dl className="mt-8 grid grid-cols-2 gap-px border border-line bg-line md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-cream p-4 md:p-5">
            <dd className="text-xl font-normal tracking-tight tabular-nums md:text-2xl">{stat.value}</dd>
            <dt className="mt-1 text-[0.625rem] uppercase tracking-[0.14em] text-muted">{stat.label}</dt>
          </div>
        ))}
      </dl>

      <Link
        to="/partners/our-client"
        className="group mt-8 flex flex-col gap-4 border border-line bg-paper p-5 transition-colors duration-200 hover:bg-cream md:flex-row md:items-center md:justify-between md:p-6"
      >
        <span className="min-w-0">
          <span className="block text-lg tracking-tight md:text-xl">{t('partners:clients.ctaTitle')}</span>
          <span className="mt-1 block max-w-[68ch] text-sm leading-relaxed text-muted">
            {t('partners:clients.ctaDesc')}
          </span>
        </span>
        <span className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-gold-deep">
          {t('partners:clients.ctaLabel')}
          <ArrowUpRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </span>
      </Link>

      {selectedClient && (
        <ClientDialog
          client={selectedClient}
          categoryLabel={getClientCategoryLabel(selectedClient.category, t)}
          onClose={() => setSelectedClient(null)}
          copy={{
            verified: t('partners:clients.modal.verified'),
            category: t('partners:clients.modal.category'),
            industry: t('partners:clients.modal.industry'),
            since: t('partners:clients.modal.since'),
            location: t('partners:clients.modal.location'),
            locationFallback: t('partners:clients.modal.locationFallback'),
            about: t('partners:clients.modal.aboutTitle'),
            website: t('partners:clients.modal.website'),
            contact: t('partners:clients.modal.contact'),
            close: t('common:dialog.close'),
          }}
        />
      )}
    </Section>
  )
}
