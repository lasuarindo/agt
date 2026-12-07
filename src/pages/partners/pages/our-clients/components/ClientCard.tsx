import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import {
  getClientCategoryLabel,
  type Client
} from '@/entities/clients'
import { getClientGradient } from '@/shared/ui/clients-gradient'
import { getClientBadgeStyle } from '@/shared/ui/clients-badge'

// ============================================================================
// CLIENT CARD - Clean Visual Style (matching TeamCard)
// ============================================================================
export default function ClientCard({
  client,
  idx,
  onClick
}: {
  client: Client
  idx: number
  onClick: () => void
}) {
  const gradient = getClientGradient(client.category)
  const badgeStyle = getClientBadgeStyle(client.category)
  const { t } = useTranslation('ourclients')
  const categoryLabel = getClientCategoryLabel(client.category, t)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: idx * 0.03 }}
      onClick={onClick}
      className="group relative overflow-hidden rounded-2xl bg-[#FAF8F5] hover:bg-white border border-gray-100 hover:border-[#E8D09E]/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg cursor-pointer"
    >
      {/* Logo/Initial Container */}
      <div className={`relative aspect-square overflow-hidden bg-linear-to-br ${gradient} flex items-center justify-center`}>
        {client.logo ? (
          <img
            src={client.logo}
            alt={client.name}
            className="w-full h-full object-contain p-8 group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              const target = e.currentTarget
              target.style.display = 'none'
              const parent = target.parentElement
              if (parent) {
                parent.innerHTML = `<span class="text-5xl font-extrabold text-white">${client.name.charAt(0)}</span>`
              }
            }}
          />
        ) : (
          <span className="text-5xl font-extrabold text-white group-hover:scale-110 transition-transform duration-500">
            {client.name.charAt(0)}
          </span>
        )}

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
            <span className="text-xs font-bold text-[#1A1A1A]">{t('grid.viewDetail')}</span>
          </div>
        </div>
      </div>

      {/* Info - Compact */}
      <div className="p-4 text-center">
        <h3 className="text-sm md:text-base font-bold text-[#1A1A1A] mb-1 truncate group-hover:text-[#8C6F3D] transition-colors">
          {client.name}
        </h3>
        <span className={`inline-block text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border ${badgeStyle} mb-1`}>
          {categoryLabel}
        </span>
        <p className="text-xs text-gray-500 truncate">{client.industry}</p>
      </div>
    </motion.div>
  )
}