import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import {
  Search,
  Filter,
  X,
  Building2
} from 'lucide-react'
import {
  getClientsData,
  getClientCategories,
  getClientCategoryLabel,
  filterClientsByCategory,
  getUniqueClientCategories,
  sortClientsByYear,
  type Client,
  type ClientCategory
} from '@/entities/clients'
import { useTranslation } from 'react-i18next'
import ClientCard from '@/pages/partners/pages/our-clients/components/ClientCard'
import ClientDetailModal from '@/pages/partners/pages/our-clients/components/ClientDetailModal'

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.5, ease: "easeOut" }
}

// ============================================================================
// CLIENTS GRID SECTION - Main Focus (matching TeamGridSection)
// ============================================================================
export default function ClientsGridSection() {
  const { t } = useTranslation('ourclients')
  const clients = useMemo(() => getClientsData(t), [t])
  const [activeFilter, setActiveFilter] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [sortBy, setSortBy] = useState<'name' | 'year'>('year')
  const [selectedClient, setSelectedClient] = useState<Client | null>(null)

  // Get unique categories for filter pills
  const categories = new Set(getUniqueClientCategories(clients))
  const categoryData = getClientCategories(t).filter(
    v => v.id === 'all' || categories.has(v.id as ClientCategory)
  )

  // Filter & Search clients
  const filteredClients = useMemo(() => {
    let result = filterClientsByCategory(clients, activeFilter as ClientCategory | 'all')

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      result = result.filter(client =>
        client.name.toLowerCase().includes(query) ||
        client.industry.toLowerCase().includes(query) ||
        client.description?.toLowerCase().includes(query)
      )
    }

    // Sort
    if (sortBy === 'name') {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name))
    } else {
      result = sortClientsByYear(result, 'desc')
    }

    return result
  }, [clients, activeFilter, searchQuery, sortBy])

  return (
    <>
      <motion.section
        className="py-16 md:py-24 bg-white relative"
        variants={fadeInUp}
        initial="initial"
        whileInView="whileInView"
        viewport={{ once: true }}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-10"
          >
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              {/* Left: Title */}
              <div>
                <div className="inline-flex items-center gap-2 text-[#8C6F3D] mb-3">
                  <Building2 className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-widest">
                    {t('grid.eyebrow')}
                  </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-extrabold text-[#1A1A1A] tracking-tight mb-2">
                  {t('grid.titlePre')}{' '}
                  <span className="text-transparent bg-clip-text bg-linear-to-r from-[#8C6F3D] to-[#C5A059]">
                    {t('grid.titleHighlight')}
                  </span>
                </h2>
                <p className="text-gray-500 text-base leading-relaxed max-w-2xl">
                  {t('grid.subtitle')}
                </p>
              </div>

              {/* Right: Results Count */}
              <div className="flex items-center gap-3 shrink-0">
                <div className="h-8 w-px bg-gray-200" />
                <div className="text-right">
                  <div className="text-2xl font-extrabold text-[#8C6F3D]">
                    {filteredClients.length}
                  </div>
                  <div className="text-xs text-gray-500">{t('grid.resultsLabel')}</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Search & Filter Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8 space-y-4"
          >
            {/* Search & Sort Row */}
            <div className="flex flex-col md:flex-row gap-3">
              {/* Search */}
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('grid.searchPlaceholder')}
                  className="w-full pl-11 pr-10 py-2.5 rounded-full border border-gray-200 focus:border-[#8C6F3D] focus:ring-2 focus:ring-[#E8D09E]/50 outline-none transition-all bg-white text-sm"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                  >
                    <X className="w-3 h-3 text-gray-500" />
                  </button>
                )}
              </div>

              {/* Sort */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'name' | 'year')}
                className="px-4 py-2.5 rounded-full border border-gray-200 focus:border-[#8C6F3D] focus:ring-2 focus:ring-[#E8D09E]/50 outline-none transition-all bg-white text-sm font-medium hover:border-[#E8D09E]/50"
              >
                <option value="year">{t('grid.sortNewest')}</option>
                <option value="name">{t('grid.sortName')}</option>
              </select>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-gray-700 shrink-0 mr-1">
                <Filter className="w-4 h-4 text-[#8C6F3D]" />
                <span className="text-xs">{t('grid.filterLabel')}</span>
              </div>
              {categoryData.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 ${
                    activeFilter === filter.id
                      ? 'bg-[#1A1A1A] text-white shadow-md'
                      : 'bg-[#FAF8F5] text-gray-600 hover:bg-[#E8D09E]/20 hover:text-[#8C6F3D]'
                  }`}
                >
                  {filter.label}
                </button>
              ))}

              {/* Reset Button */}
              {(activeFilter !== 'all' || searchQuery) && (
                <button
                  onClick={() => {
                    setActiveFilter('all')
                    setSearchQuery('')
                  }}
                  className="px-3.5 py-1.5 rounded-full bg-[#E8D09E]/20 text-[#8C6F3D] text-xs font-bold hover:bg-[#E8D09E]/30 transition-colors ml-auto"
                >
                  {t('grid.reset')}
                </button>
              )}
            </div>

            {/* Active Filters Display */}
            {(activeFilter !== 'all' || searchQuery) && (
              <div className="flex items-center gap-2 flex-wrap pt-2 border-t border-gray-100">
                <span className="text-xs text-gray-500">{t('grid.activeLabel')}</span>
                {activeFilter !== 'all' && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#8C6F3D] bg-[#E8D09E]/20 px-2.5 py-1 rounded-full">
                    {getClientCategoryLabel(activeFilter as ClientCategory, t)}
                    <button
                      onClick={() => setActiveFilter('all')}
                      className="hover:text-[#6b5530] ml-0.5"
                    >
                      ×
                    </button>
                  </span>
                )}
                {searchQuery && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#8C6F3D] bg-[#E8D09E]/20 px-2.5 py-1 rounded-full">
                    "{searchQuery}"
                    <button
                      onClick={() => setSearchQuery('')}
                      className="hover:text-[#6b5530] ml-0.5"
                    >
                      ×
                    </button>
                  </span>
                )}
              </div>
            )}
          </motion.div>

          {/* Clients Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeFilter}-${searchQuery}-${sortBy}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4"
            >
              {filteredClients.map((client, idx) => (
                <ClientCard
                  key={client.id}
                  client={client}
                  idx={idx}
                  onClick={() => setSelectedClient(client)}
                />
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Empty State */}
          {filteredClients.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <div className="w-20 h-20 bg-[#FAF8F5] rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Search className="w-10 h-10 text-[#8C6F3D]" />
              </div>
              <h3 className="text-xl font-bold text-[#1A1A1A] mb-2">
                {t('grid.emptyTitle')}
              </h3>
              <p className="text-sm text-gray-500 mb-6">
                {t('grid.emptyDesc')}
              </p>
              <button
                onClick={() => {
                  setActiveFilter('all')
                  setSearchQuery('')
                }}
                className="inline-flex items-center gap-2 bg-[#C5A059] text-[#1A1A1A] px-6 py-3 rounded-xl font-bold text-sm hover:bg-[#E8D09E] transition-all duration-300"
              >
                <span>{t('grid.reset')}</span>
              </button>
            </motion.div>
          )}
        </div>
      </motion.section>

      {/* Modal */}
      <AnimatePresence>
        {selectedClient && (
          <ClientDetailModal
            client={selectedClient}
            onClose={() => setSelectedClient(null)}
          />
        )}
      </AnimatePresence>
    </>
  )
}