import { motion } from 'motion/react'
import { X, CheckCircle2, LayoutGrid, Building2, Calendar, MapPin } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { getClientCategoryLabel, type Client } from '@/entities/clients'
import { getModalImageByCategory } from '@/pages/partners/data'

// ============================================================================
// CLIENT DETAIL MODAL
// ============================================================================
export function ClientDetailModal({
  client,
  onClose
}: {
  client: Client
  onClose: () => void
}) {
  const { t } = useTranslation('partners')

  return (
    <>
      {/* Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
      />
      
      {/* Modal Content */}
      <div className="fixed inset-0 pointer-events-none z-[101] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="w-full max-w-4xl bg-white rounded-[32px] overflow-hidden pointer-events-auto flex flex-col md:flex-row relative shadow-2xl"
        >
          {/* Close Button Mobile */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-[110] w-8 h-8 md:hidden bg-white/50 backdrop-blur-md rounded-full flex items-center justify-center"
          >
            <X className="w-5 h-5 text-gray-800" />
          </button>

          {/* Left Side */}
          <div className="w-full md:w-[45%] h-64 md:h-auto relative bg-gray-900 overflow-hidden">
            <div className="absolute inset-0 bg-black/20 z-10"></div>
            <img 
              src={getModalImageByCategory(client.category)} 
              alt={client.name}
              className="w-full h-full object-cover object-center"
            />
            
            {/* Verified Badge */}
            <div className="absolute top-6 left-6 z-20">
              <div className="flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/30">
                <CheckCircle2 className="w-4 h-4 text-white" />
                <span className="text-xs font-semibold text-white">{t('clients.modal.verified')}</span>
              </div>
            </div>
            
            {/* Brand Name on Image */}
            <div className="absolute top-16 left-6 z-20">
              <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
                {client.name}
              </h2>
            </div>
          </div>

          {/* Right Side */}
          <div className="w-full md:w-[55%] p-6 md:p-10 bg-white flex flex-col justify-between">
            <div>
              {/* Close Button Desktop */}
              <div className="hidden md:flex justify-end mb-4 absolute top-6 right-6 z-[110]">
                <button
                  onClick={onClose}
                  className="text-gray-400 hover:text-gray-800 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Info Grid */}
              <div className="grid grid-cols-2 gap-4 mb-8 pt-2">
                <div className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <LayoutGrid className="w-4 h-4 text-amber-700" />
                    <span className="text-[10px] font-bold text-amber-700 uppercase">{t('clients.modal.category')}</span>
                  </div>
                  <p className="font-semibold text-sm md:text-base text-gray-900">
                    {getClientCategoryLabel(client.category, t)}
                  </p>
                </div>
                
                <div className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <Building2 className="w-4 h-4 text-amber-700" />
                    <span className="text-[10px] font-bold text-amber-700 uppercase">{t('clients.modal.industry')}</span>
                  </div>
                  <p className="font-semibold text-sm md:text-base text-gray-900">
                    {client.industry}
                  </p>
                </div>

                <div className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="w-4 h-4 text-amber-700" />
                    <span className="text-[10px] font-bold text-amber-700 uppercase">{t('clients.modal.since')}</span>
                  </div>
                  <p className="font-semibold text-sm md:text-base text-gray-900">
                    {client.since}
                  </p>
                </div>

                <div className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="w-4 h-4 text-amber-700" />
                    <span className="text-[10px] font-bold text-amber-700 uppercase">{t('clients.modal.location')}</span>
                  </div>
                  <p className="font-semibold text-sm md:text-base text-gray-900 truncate">
                    {client.location || t('clients.modal.locationFallback')}
                  </p>
                </div>
              </div>

              {/* About Section */}
              <div className="mb-8">
                <h4 className="text-[11px] font-bold text-amber-700 uppercase tracking-widest mb-3">
                  {t('clients.modal.aboutTitle')}
                </h4>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                  {t('clients.modal.aboutDescription', { description: client.description, name: client.name })}
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-100">
              <button className="flex-1 bg-black text-white px-6 py-3.5 rounded-xl font-semibold text-sm hover:bg-gray-800 transition-colors text-center">
                {t('clients.modal.contact')}
              </button>
              <a 
                href={client.website || "#"} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex-1 bg-[#F5F5F7] text-gray-800 px-6 py-3.5 rounded-xl font-semibold text-sm hover:bg-gray-200 transition-colors text-center cursor-pointer"
              >
                {t('clients.modal.website')}
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  )
}