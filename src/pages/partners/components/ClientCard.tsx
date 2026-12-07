import { motion } from 'motion/react'
import { Calendar, CheckCircle2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { type Client } from '@/entities/clients'

// ============================================================================
// CLIENT CARD
// ============================================================================
export function ClientCard({
  client,
  idx,
  onClick
}: {
  client: Client
  idx: number
  onClick: () => void
}) {
  const { t } = useTranslation('partners')

  return (
    <motion.div
      key={client.name}
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3, delay: idx * 0.05 }}
      onClick={onClick}
      className="group relative bg-white rounded-2xl p-5 border border-gray-100 hover:border-[#E8D09E]/50 hover:shadow-lg transition-all duration-300 cursor-pointer"
    >
      <div className="flex items-start gap-3">
        <div className="w-12 h-12 bg-linear-to-br from-[#1A1A1A] to-[#2a2a2a] rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
          <span className="text-[#E8D09E] font-extrabold text-lg">{client.name.charAt(0)}</span>
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-[#1A1A1A] text-base mb-1 truncate group-hover:text-[#8C6F3D] transition-colors">
            {client.name}
          </h3>
          <p className="text-xs text-gray-500 mb-2">{client.industry}</p>
          <div className="flex items-center gap-3 text-[10px] text-gray-400">
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              <span className="font-semibold">{t('clients.since')} {client.since}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
      </div>
    </motion.div>
  )
}