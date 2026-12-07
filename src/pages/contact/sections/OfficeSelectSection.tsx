import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { MapPin, Building2, ChevronDown, Check } from 'lucide-react'
import type { OfficeProps } from '@/entities/offices'

// ============================================================================
// OFFICE SELECTOR SECTION - BARU (Multi-Office)
// ============================================================================
export default function OfficeSelectSection({
  activeOffice,
  setActiveOffice,
  offices
}: {
  activeOffice: OfficeProps
  setActiveOffice: (office: OfficeProps) => void
  offices: OfficeProps[]
}) {
  const { t } = useTranslation('contact')
  const [isSelect, setIsSelect] = useState<boolean>(false)

  const selectOffice = (id: string) => {
    const find = offices.find(o => o.id === id)
    if (find) {
      setActiveOffice(find)
      setIsSelect(false)
    }
  }

  const getTypeLabel = (type: OfficeProps['type']) => {
    return t(`officeSelect.type.${type}`)
  }

  const getTypeBadgeClass = (type: OfficeProps['type']) => {
    switch (type) {
      case 'hq':
        return 'bg-[#E8D09E]/30 text-[#8C6F3D]'
      case 'regional':
        return 'bg-blue-100 text-blue-700'
      case 'branch':
        return 'bg-purple-100 text-purple-700'
      default:
        return 'bg-gray-100 text-gray-500'
    }
  }

  const getTypeIconClass = (type: OfficeProps['type']) => {
    switch (type) {
      case 'hq':
        return 'bg-linear-to-br from-[#E8D09E] to-[#C5A059] text-white shadow-md'
      case 'regional':
        return 'bg-blue-100 text-blue-700'
      case 'branch':
        return 'bg-purple-100 text-purple-700'
      default:
        return 'bg-[#E8D09E]/20 text-[#8C6F3D]'
    }
  }

  return (
    <motion.section
      className="py-16 md:py-24 bg-[#FAF8F5] relative"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#8C6F3D]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-4">
          <div className="inline-flex items-center gap-2 bg-white border border-[#E8D09E]/40 px-4 py-2 rounded-full shadow-sm">
            <MapPin className="w-4 h-4 text-[#8C6F3D]" />
            <span className="text-xs font-bold text-[#8C6F3D] uppercase tracking-widest">
              {t('officeSelect.eyebrow')}
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1A1A1A] tracking-tight">
            {t('officeSelect.titlePre')}{' '}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-[#8C6F3D] to-[#C5A059]">
              {t('officeSelect.titleHighlight')}
            </span>
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            {t('officeSelect.subtitle')}
          </p>
        </div>

        {/* Selector Card */}
        <div className="bg-white rounded-3xl p-4 md:p-5 border border-[#E8D09E]/30 shadow-sm relative">
          <div className="flex items-center gap-4 pr-14">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${getTypeIconClass(activeOffice.type)}`}>
              <Building2 className="w-6 h-6" />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap mb-0.5">
                <h3 className="text-lg md:text-xl font-bold text-[#1A1A1A] truncate">
                  {activeOffice.city}
                </h3>
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full shrink-0 ${getTypeBadgeClass(activeOffice.type)}`}>
                  {getTypeLabel(activeOffice.type)}
                </span>
              </div>
              <p className="text-sm text-gray-500 truncate">
                {activeOffice.countryName} • {activeOffice.address.split('\n')[0]}
              </p>
            </div>
          </div>

          <button
            type="button"
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-xl border border-gray-200 hover:border-[#C5A059]/40 hover:bg-[#FAF8F5] transition-all cursor-pointer group"
            onClick={() => setIsSelect(!isSelect)}
          >
            <ChevronDown className={`w-5 h-5 text-gray-600 group-hover:text-[#8C6F3D] transition-transform duration-300 ${isSelect ? 'rotate-180' : 'rotate-0'}`} />
          </button>

          <AnimatePresence>
            {isSelect && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="fixed inset-0 z-40"
                  onClick={() => setIsSelect(false)}
                />
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute right-4 top-full mt-2 z-50 w-[calc(100%-2rem)] max-w-md bg-white rounded-2xl border border-[#E8D09E]/30 shadow-2xl overflow-hidden"
                >
                  <div className="px-4 py-3 bg-[#FAF8F5] border-b border-[#E8D09E]/20">
                    <p className="text-xs font-bold text-[#8C6F3D] uppercase tracking-wider">
                      {t('officeSelect.pickerTitle', { n: offices.length })}
                    </p>
                  </div>

                  <div className="max-h-[360px] overflow-y-auto">
                    {offices.map(office => {
                      const isActive = office.id === activeOffice.id
                      const isHQ = office.type === 'hq'
                      const firstLineAddress = office.address.split('\n')[0]

                      return (
                        <button
                          key={office.id}
                          onClick={() => selectOffice(office.id)}
                          className={`w-full px-4 py-3 text-left transition-all border-b border-gray-100 last:border-b-0 group/item ${
                            isActive ? 'bg-[#FAF8F5]' : 'hover:bg-[#FAF8F5]/50'
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <div className={`p-2 rounded-lg shrink-0 ${
                              isHQ
                                ? 'bg-linear-to-br from-[#E8D09E] to-[#C5A059] text-white'
                                : isActive
                                  ? 'bg-[#E8D09E]/20 text-[#8C6F3D]'
                                  : 'bg-gray-100 text-gray-600'
                            }`}>
                              <Building2 className="w-4 h-4" />
                            </div>

                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-0.5">
                                <h4 className={`text-sm font-bold truncate ${
                                  isActive ? 'text-[#1A1A1A]' : 'text-gray-700 group-hover/item:text-[#1A1A1A]'
                                }`}>
                                  {office.city}
                                </h4>
                                <span className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${getTypeBadgeClass(office.type)}`}>
                                  {getTypeLabel(office.type)}
                                </span>
                              </div>
                              <p className="text-xs text-gray-500 truncate">
                                {firstLineAddress}
                              </p>
                            </div>

                            {isActive && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="p-1 bg-emerald-100 rounded-full shrink-0"
                              >
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                              </motion.div>
                            )}
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.section>
  )
}