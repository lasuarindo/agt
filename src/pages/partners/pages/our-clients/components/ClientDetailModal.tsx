import { motion } from 'motion/react'
import {
  ArrowLeft,
  X,
  Building2,
  Globe,
  Calendar,
  CheckCircle2,
  Briefcase,
  MapPin,
  Users
} from 'lucide-react'
import {
  getClientCategoryLabel,
  type Client
} from '@/entities/clients'
import { getClientGradient } from '@/shared/ui/clients-gradient'
import { getClientBadgeStyle } from '@/shared/ui/clients-badge'
import { useTranslation } from 'react-i18next'

// ============================================================================
// CLIENT DETAIL MODAL
// ============================================================================
export default function ClientDetailModal({
  client,
  onClose
}: {
  client: Client
  onClose: () => void
}) {
  const gradient = getClientGradient(client.category)
  const badgeStyle = getClientBadgeStyle(client.category)
  const { t } = useTranslation('ourclients')
  const categoryLabel = getClientCategoryLabel(client.category, t)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 md:p-4 md:backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative bg-white shadow-2xl size-full md:rounded-3xl md:max-w-3xl md:w-full md:max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-lg"
        >
          <X className="w-5 h-5 text-gray-600" />
        </button>

        {/* Header with Gradient */}
        <div className={`relative h-56 md:h-64 bg-linear-to-br ${gradient} overflow-hidden`}>
          <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />

          {/* Logo/Initial */}
          <div className="absolute bottom-6 left-6 md:left-8 flex items-end gap-4">
            <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center shadow-xl shrink-0">
              {client.logo ? (
                <img
                  src={client.logo}
                  alt={client.name}
                  className="w-full h-full object-contain p-3 rounded-2xl"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                  }}
                />
              ) : (
                <span className="text-3xl font-extrabold text-[#1A1A1A]">
                  {client.name.charAt(0)}
                </span>
              )}
            </div>
            <div className="pb-2">
              <span className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full mb-1">
                <CheckCircle2 className="w-3 h-3" />
                {t('modal.verified')}
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-white drop-shadow-md">
                {client.name}
              </h2>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 space-y-6">
          {/* Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Category */}
            <div className="bg-[#FAF8F5] rounded-2xl p-5 border border-[#E8D09E]/30">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-[#E8D09E]/20 text-[#8C6F3D] rounded-xl flex items-center justify-center shrink-0">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#1A1A1A] text-sm mb-1">{t('modal.category')}</h4>
                  <span className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${badgeStyle}`}>
                    {categoryLabel}
                  </span>
                </div>
              </div>
            </div>

            {/* Industry */}
            <div className="bg-[#FAF8F5] rounded-2xl p-5 border border-[#E8D09E]/30">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-[#E8D09E]/20 text-[#8C6F3D] rounded-xl flex items-center justify-center shrink-0">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#1A1A1A] text-sm mb-1">{t('modal.industry')}</h4>
                  <p className="text-sm text-gray-600">{client.industry}</p>
                </div>
              </div>
            </div>

            {/* Since */}
            <div className="bg-[#FAF8F5] rounded-2xl p-5 border border-[#E8D09E]/30">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-[#E8D09E]/20 text-[#8C6F3D] rounded-xl flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-[#1A1A1A] text-sm mb-1">{t('modal.since')}</h4>
                  <p className="text-sm text-gray-600">{client.since}</p>
                </div>
              </div>
            </div>

            {/* Location */}
            {client.location && (
              <div className="bg-[#FAF8F5] rounded-2xl p-5 border border-[#E8D09E]/30">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-[#E8D09E]/20 text-[#8C6F3D] rounded-xl flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#1A1A1A] text-sm mb-1">{t('modal.location')}</h4>
                    <p className="text-sm text-gray-600">{client.location}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Description */}
          {client.description && (
            <div>
              <h3 className="text-lg font-bold text-[#1A1A1A] mb-3 flex items-center gap-2">
                <Users className="w-5 h-5 text-[#8C6F3D]" />
                {t('modal.about')}
              </h3>
              <p className="text-gray-600 leading-relaxed">{client.description}</p>
            </div>
          )}

          {/* Website CTA */}
          {client.website && (
            <a
              href={client.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-[#2a2a2a] transition-all duration-300 group"
            >
              <Globe className="w-4 h-4" />
              <span>{t('modal.website')}</span>
              <ArrowLeft className="w-4 h-4 rotate-180 group-hover:translate-x-1 transition-transform" />
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}