import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import {
  ArrowUpRight,
  Building2,
  Calendar,
  CheckCircle2,
  ShieldCheck,
  Sparkles
} from 'lucide-react'
import {
  filterClientsByCategory,
  getClientCategories,
  getClientsData,
  getUniqueClientCategories,
  type Client,
  type ClientCategory
} from '@/entities/clients'
import { ClientCard } from '@/pages/partners/components/ClientCard'
import { ClientDetailModal } from '@/pages/partners/components/ClientDetailModal'

// ============================================================================
// CLIENTS SECTION
// ============================================================================
export default function ClientsSection() {
  const { t } = useTranslation('partners')
  const [activeFilter, setActiveFilter] = useState<string>('all')
  const [selectedClient, setSelectedClient] = useState<Client | null>(null)

  const clients = getClientsData(t)

  // Get unique categories untuk filter pills
  const categories = new Set(getUniqueClientCategories(clients));
  const categoryData = getClientCategories(t).filter(v => v.id === 'all' || categories.has(v.id))

  // Filter clients
  const filteredClients = filterClientsByCategory(
    clients,
    activeFilter as ClientCategory | 'all'
  )

  return (
    <section className="py-16 md:py-24 bg-[#FAF8F5] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-linear-to-b from-[#E8D09E]/5 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 space-y-4"
        >
          <div className="inline-flex items-center gap-2 bg-white border border-[#E8D09E]/40 px-4 py-2 rounded-full">
            <ShieldCheck className="w-4 h-4 text-[#8C6F3D]" />
            <span className="text-xs font-bold text-[#8C6F3D] uppercase tracking-widest">{t('clients.badge')}</span>
          </div>

          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1A1A1A] tracking-tight">
            {t('clients.titlePre')} <span className="text-transparent bg-clip-text bg-linear-to-r from-[#8C6F3D] to-[#C5A059]">{t('clients.titleHighlight')}</span>
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed max-w-2xl mx-auto">
            {t('clients.subtitle')}
          </p>
        </motion.div>

        {/* Filter Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {categoryData.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeFilter === filter.id
                  ? 'bg-[#1A1A1A] text-white shadow-md'
                  : 'bg-[#FAF8F5] text-gray-600 hover:bg-[#E8D09E]/20 hover:text-[#8C6F3D]'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </motion.div>

        {/* Clients Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          <AnimatePresence mode="wait">
            {filteredClients.map((client, idx) => (
              <ClientCard
                key={client.name}
                client={client}
                idx={idx}
                onClick={() => setSelectedClient(client)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Stats Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { value: t('clients.stat1Value'), label: t('clients.stat1Label') },
            { value: t('clients.stat2Value'), label: t('clients.stat2Label') },
            { value: t('clients.stat3Value'), label: t('clients.stat3Label') },
            { value: t('clients.stat4Value'), label: t('clients.stat4Label') }
          ].map((stat, idx) => (
            <div key={idx} className="text-center p-4 bg-white rounded-xl border border-gray-100">
              <p className="text-2xl font-extrabold text-[#1A1A1A] mb-1">{stat.value}</p>
              <p className="text-xs text-gray-500 font-medium">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* CTA - Lihat Semua Client */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12"
        >
          <Link
            to="/partners/our-client"
            className="group relative block bg-linear-to-br from-[#FAF8F5] via-white to-[#FAF8F5] rounded-3xl p-8 md:p-10 border border-[#E8D09E]/30 hover:border-[#C5A059]/50 shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden"
          >
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-linear-to-br from-[#C5A059]/10 to-transparent rounded-full blur-3xl pointer-events-none group-hover:from-[#C5A059]/20 transition-all duration-500" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-linear-to-tr from-[#E8D09E]/10 to-transparent rounded-full blur-3xl pointer-events-none" />

            {/* Content */}
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 md:gap-8">
              {/* Left: Icon & Stats */}
              <div className="flex items-center gap-4 shrink-0">
                <div className="relative">
                  <div className="w-16 h-16 bg-linear-to-br from-[#C5A059] to-[#8C6F3D] rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500">
                    <Building2 className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-white border-2 border-[#C5A059] rounded-full flex items-center justify-center">
                    <Sparkles className="w-3 h-3 text-[#C5A059]" />
                  </div>
                </div>

                <div className="hidden md:block">
                  <div className="text-3xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-[#8C6F3D] to-[#C5A059] mb-1">
                    {t('clients.ctaValue')}
                  </div>
                  <div className="text-xs text-gray-500 font-medium">
                    {t('clients.ctaLabel')}
                  </div>
                </div>
              </div>

              {/* Middle: Text Content */}
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-lg md:text-xl font-bold text-[#1A1A1A] mb-2 group-hover:text-[#8C6F3D] transition-colors">
                  {t('clients.ctaTitle')}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {t('clients.ctaDesc')}
                </p>
              </div>

              {/* Right: Arrow Indicator */}
              <div className="shrink-0">
                <div className="w-12 h-12 bg-[#1A1A1A] group-hover:bg-[#C5A059] rounded-full flex items-center justify-center transition-all duration-500 group-hover:scale-110 shadow-lg">
                  <ArrowUpRight className="w-5 h-5 text-white group-hover:rotate-45 transition-transform duration-500" />
                </div>
              </div>
            </div>

            {/* Bottom Stats (Mobile) */}
            <div className="md:hidden mt-6 pt-6 border-t border-[#E8D09E]/20 flex items-center justify-center gap-6">
              <div className="text-center">
                <div className="text-2xl font-extrabold text-[#8C6F3D]">{t('clients.ctaMobileBrand')}</div>
                <div className="text-xs text-gray-500">{t('clients.ctaMobileBrandLabel')}</div>
              </div>
              <div className="w-px h-8 bg-[#E8D09E]/30" />
              <div className="text-center">
                <div className="text-2xl font-extrabold text-[#8C6F3D]">{t('clients.ctaMobileInd')}</div>
                <div className="text-xs text-gray-500">{t('clients.ctaMobileIndLabel')}</div>
              </div>
              <div className="w-px h-8 bg-[#E8D09E]/30" />
              <div className="text-center">
                <div className="text-2xl font-extrabold text-[#8C6F3D]">{t('clients.ctaMobileYear')}</div>
                <div className="text-xs text-gray-500">{t('clients.ctaMobileYearLabel')}</div>
              </div>
            </div>
          </Link>
        </motion.div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedClient && (
          <ClientDetailModal
            client={selectedClient}
            onClose={() => setSelectedClient(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
