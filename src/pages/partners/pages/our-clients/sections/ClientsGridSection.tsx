import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Filter, Search, X } from 'lucide-react'
import {
  filterClientsByCategory,
  getClientCategories,
  getClientCategoryLabel,
  getClientsData,
  getUniqueClientCategories,
  sortClientsByYear,
  type Client,
  type ClientCategory,
} from '@/entities/clients'
import ClientCard from '@/pages/partners/pages/our-clients/components/ClientCard'
import { ClientDialog } from '@/pages/partners/components/ClientDialog'
import { Section } from '@/shared/ui/Section'

/**
 * Full client directory: search, sort and category filter over the entity list,
 * one native dialog per record. All copy comes from `ourclients`.
 */
export default function ClientsGridSection() {
  const { t } = useTranslation(['ourclients', 'common'])
  const clients = useMemo(() => getClientsData(t), [t])
  const [activeFilter, setActiveFilter] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [sortBy, setSortBy] = useState<'name' | 'year'>('year')
  const [selectedClient, setSelectedClient] = useState<Client | null>(null)

  const categories = new Set(getUniqueClientCategories(clients))
  const categoryData = getClientCategories(t).filter(
    (c) => c.id === 'all' || categories.has(c.id as ClientCategory),
  )

  const filteredClients = useMemo(() => {
    let result = filterClientsByCategory(clients, activeFilter as ClientCategory | 'all')

    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      result = result.filter(
        (client) =>
          client.name.toLowerCase().includes(query) ||
          client.industry.toLowerCase().includes(query) ||
          client.description?.toLowerCase().includes(query),
      )
    }

    return sortBy === 'name'
      ? [...result].sort((a, b) => a.name.localeCompare(b.name))
      : sortClientsByYear(result, 'desc')
  }, [clients, activeFilter, searchQuery, sortBy])

  const isFiltering = activeFilter !== 'all' || Boolean(searchQuery)

  const reset = () => {
    setActiveFilter('all')
    setSearchQuery('')
  }

  return (
    <Section
      id="clients-grid"
      eyebrow={t('ourclients:grid.eyebrow')}
      title={`${t('ourclients:grid.titlePre')} ${t('ourclients:grid.titleHighlight')}`}
      lead={t('ourclients:grid.subtitle')}
      tone="paper"
    >
      {/* Toolbar */}
      <div className="flex flex-col gap-3 border-y border-line py-4 md:flex-row md:items-center">
        <div className="relative flex-1">
          <label htmlFor="client-search" className="sr-only">
            {t('ourclients:grid.searchPlaceholder')}
          </label>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-deep"
          />
          <input
            id="client-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('ourclients:grid.searchPlaceholder')}
            className="min-h-11 w-full rounded-[var(--radius-card)] border border-line bg-paper py-2.5 pl-10 pr-10 text-sm text-ink placeholder:text-muted focus:border-gold-deep"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label={t('ourclients:grid.reset')}
              className="absolute right-1.5 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center text-muted hover:text-ink"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <label
            htmlFor="client-sort"
            className="text-[0.625rem] font-medium uppercase tracking-[0.14em] text-muted"
          >
            {t('ourclients:grid.filterLabel')}
          </label>
          <select
            id="client-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'name' | 'year')}
            className="min-h-11 rounded-[var(--radius-card)] border border-line bg-paper px-3 text-sm hover:border-gold focus:border-gold-deep"
          >
            <option value="year">{t('ourclients:grid.sortNewest')}</option>
            <option value="name">{t('ourclients:grid.sortName')}</option>
          </select>
        </div>
      </div>

      {/* Category filter */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="mr-1 inline-flex items-center gap-2 text-[0.625rem] font-medium uppercase tracking-[0.14em] text-muted">
          <Filter aria-hidden="true" className="h-3.5 w-3.5 text-gold-deep" />
          {t('ourclients:grid.filterLabel')}
        </span>
        {categoryData.map((filter) => {
          const active = activeFilter === filter.id
          return (
            <button
              key={filter.id}
              type="button"
              aria-pressed={active}
              onClick={() => setActiveFilter(filter.id)}
              className={`inline-flex min-h-11 items-center rounded-[var(--radius-card)] border px-3.5 py-2 text-xs transition-colors duration-200 ${
                active
                  ? 'border-ink bg-ink text-paper'
                  : 'border-line bg-paper text-muted hover:border-gold hover:text-ink'
              }`}
            >
              {filter.label}
            </button>
          )
        })}
      </div>

      {/* Active filters */}
      {isFiltering && (
        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-line pt-3">
          <span className="text-[0.625rem] font-medium uppercase tracking-[0.14em] text-muted">
            {t('ourclients:grid.activeLabel')}
          </span>

          {activeFilter !== 'all' && (
            <span className="inline-flex h-8 items-center gap-1.5 border border-line bg-cream px-2.5 text-xs text-gold-deep">
              {getClientCategoryLabel(activeFilter as ClientCategory, t)}
              <button
                type="button"
                onClick={() => setActiveFilter('all')}
                aria-label={t('ourclients:grid.reset')}
                className="inline-flex h-6 w-6 items-center justify-center hover:text-ink"
              >
                <X aria-hidden="true" className="h-3 w-3" />
              </button>
            </span>
          )}

          {searchQuery && (
            <span className="inline-flex h-8 items-center gap-1.5 border border-line bg-cream px-2.5 text-xs text-gold-deep">
              "{searchQuery}"
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={t('ourclients:grid.reset')}
                className="inline-flex h-6 w-6 items-center justify-center hover:text-ink"
              >
                <X aria-hidden="true" className="h-3 w-3" />
              </button>
            </span>
          )}

          <button
            type="button"
            onClick={reset}
            className="ml-auto inline-flex min-h-11 items-center px-2 text-xs font-medium text-gold-deep underline-offset-4 hover:underline"
          >
            {t('ourclients:grid.reset')}
          </button>
        </div>
      )}

      {/* Count */}
      <div className="mt-8 flex items-baseline justify-between gap-4 border-b border-line pb-3">
        <p className="text-[0.625rem] font-medium uppercase tracking-[0.16em] text-muted">
          {t('ourclients:grid.eyebrow')}
        </p>
        <p className="text-sm tabular-nums text-gold-deep">
          {filteredClients.length} {t('ourclients:grid.resultsLabel')}
        </p>
      </div>

      {/* Grid */}
      {filteredClients.length > 0 ? (
        <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
          {filteredClients.map((client) => (
            <li key={client.id}>
              <ClientCard client={client} onClick={() => setSelectedClient(client)} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-6 border border-line bg-cream px-6 py-16 text-center">
          <Search aria-hidden="true" className="mx-auto h-8 w-8 text-gold-deep" />
          <h3 className="mt-4 text-xl font-normal tracking-tight">{t('ourclients:grid.emptyTitle')}</h3>
          <p className="mx-auto mt-2 max-w-[46ch] text-sm leading-relaxed text-muted">
            {t('ourclients:grid.emptyDesc')}
          </p>
          <button
            type="button"
            onClick={reset}
            className="u-step mt-6 inline-flex min-h-12 items-center justify-center rounded-[var(--radius-card)] bg-ink px-6 py-3 text-sm font-medium text-paper hover:bg-gold-deep"
          >
            {t('ourclients:grid.reset')}
          </button>
        </div>
      )}

      {selectedClient && (
        <ClientDialog
          client={selectedClient}
          categoryLabel={getClientCategoryLabel(selectedClient.category, t)}
          onClose={() => setSelectedClient(null)}
          copy={{
            verified: t('ourclients:modal.verified'),
            category: t('ourclients:modal.category'),
            industry: t('ourclients:modal.industry'),
            since: t('ourclients:modal.since'),
            location: t('ourclients:modal.location'),
            locationFallback: t('ourclients:modal.locationFallback'),
            about: t('ourclients:modal.about'),
            website: t('ourclients:modal.website'),
            close: t('common:dialog.close'),
          }}
        />
      )}
    </Section>
  )
}
