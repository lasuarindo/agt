import { motion, AnimatePresence } from 'motion/react'
import { useTranslation } from 'react-i18next'
import type { TFunction } from 'i18next'
import {
  MapPin,
  Clock,
  Calendar,
  AlertCircle,
  Award,
  ArrowRight,
  ExternalLink
} from 'lucide-react'
import type { OfficeProps } from '@/entities/offices'

const DAY_KEYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'] as const

const getCurrentDay = (t: TFunction) => {
  return t(`days.${DAY_KEYS[new Date().getDay()]}`)
}

// ============================================================================
// OFFICE DETAIL SECTION - Dinamis (Map + Hours + Holidays + Visit CTA)
// ============================================================================
export default function OfficeSelectedDetailSection({ activeOffice }: { activeOffice: OfficeProps }) {
  const { t } = useTranslation('contact')
  const currentDay = getCurrentDay(t)

  return (
    <section className="py-16 md:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <div className="inline-flex items-center gap-2 bg-[#FAF8F5] border border-[#E8D09E]/40 px-4 py-2 rounded-full">
            <MapPin className="w-4 h-4 text-[#8C6F3D]" />
            <span className="text-xs font-bold text-[#8C6F3D] uppercase tracking-widest">
              {t('detail.eyebrow')}
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1A1A1A] tracking-tight">
            {t('detail.titlePre')}{' '}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-[#8C6F3D] to-[#C5A059]">
              {t('detail.titleHighlight', { city: activeOffice.city })}
            </span>
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            {t('detail.subtitle', { city: activeOffice.city })}
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeOffice.id + '-detail'}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="space-y-6"
          >
            {/* Map Placeholder */}
            <motion.div
              key={activeOffice.id + '-map'}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative rounded-3xl overflow-hidden shadow-xl min-h-[400px] bg-linear-to-br from-[#1A1A1A] to-[#2a2a2a]"
            >
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: `linear-gradient(rgba(232, 208, 158, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(232, 208, 158, 0.3) 1px, transparent 1px)`,
                  backgroundSize: '40px 40px'
                }}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                <div className="w-20 h-20 bg-[#E8D09E]/20 rounded-2xl flex items-center justify-center mb-4 border border-[#E8D09E]/30">
                  <MapPin className="w-10 h-10 text-[#E8D09E]" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {activeOffice.label} - {activeOffice.city}
                </h3>
                <p className="text-sm text-gray-400 mb-6 max-w-sm whitespace-pre-line leading-relaxed">
                  {activeOffice.address}
                </p>
                <a
                  href={activeOffice.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#C5A059] text-[#1A1A1A] px-6 py-3 rounded-xl font-bold hover:bg-[#E8D09E] transition-all duration-300"
                >
                  <span>{t('detail.mapCta')}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </motion.div>

            {/* Office Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Jam Operasional */}
              <div className="bg-[#FAF8F5] rounded-3xl p-6 border border-[#E8D09E]/30 shadow-sm">
                <div className="flex items-start gap-3 mb-4">
                  <div className="p-2 bg-[#E8D09E]/20 text-[#8C6F3D] rounded-xl shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#1A1A1A]">{t('detail.hoursTitle')}</h4>
                    {activeOffice.timezone && (
                      <p className="text-xs text-gray-500 mt-0.5">{activeOffice.timezone}</p>
                    )}
                  </div>
                </div>
                <div className="space-y-1.5 text-sm">
                  {activeOffice.operatingHours.map((item, idx) => {
                    const isToday = item.day.toLowerCase().includes(currentDay.toLowerCase())
                    return (
                      <div
                        key={idx}
                        className={`flex justify-between items-center py-2 px-3 rounded-lg ${
                          isToday ? 'bg-white border border-[#E8D09E]/40' : ''
                        }`}
                      >
                        <span className={`text-gray-600 ${isToday ? 'font-semibold text-[#8C6F3D]' : ''}`}>
                          {item.day}
                          {isToday && (
                            <span className="ml-2 text-[10px] bg-[#C5A059] text-white px-1.5 py-0.5 rounded-full">
                              {t('detail.today')}
                            </span>
                          )}
                        </span>
                        <span className={`font-semibold ${item.isClosed ? 'text-red-500' : 'text-[#1A1A1A]'}`}>
                          {item.hours}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Hari Libur */}
              <div className="bg-[#FAF8F5] rounded-3xl p-6 border border-[#E8D09E]/30 shadow-sm">
                <div className="flex items-start gap-3 mb-4">
                  <div className="p-2 bg-[#E8D09E]/20 text-[#8C6F3D] rounded-xl shrink-0">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-[#1A1A1A]">{t('detail.holidaysTitle')}</h4>
                </div>
                <div className="space-y-2 mb-3">
                  {activeOffice.holidays.map((holiday, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" />
                      <span>{holiday}</span>
                    </div>
                  ))}
                </div>
                {activeOffice.notes && (
                  <div className="flex items-start gap-2 text-xs text-gray-600 bg-white border border-[#E8D09E]/30 rounded-xl p-3">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#8C6F3D]" />
                    <span className="leading-relaxed">{activeOffice.notes}</span>
                  </div>
                )}
              </div>
            </div>

            {/* CTA Kunjungan Bisnis */}
            <div className="bg-linear-to-br from-[#1A1A1A] to-[#2a2a2a] rounded-3xl p-6 md:p-8 text-white shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#C5A059]/10 rounded-full blur-3xl" />
              <div className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Award className="w-5 h-5 text-[#E8D09E]" />
                    <h4 className="font-bold">{t('detail.visitTitle')}</h4>
                  </div>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {t('detail.visitDesc', { city: activeOffice.city })}
                  </p>
                </div>
                <a
                  href={`mailto:${activeOffice.email}?subject=Permintaan%20Kunjungan%20offices%20${activeOffice.city}`}
                  className="inline-flex items-center gap-2 bg-[#C5A059] text-[#1A1A1A] px-6 py-3 rounded-xl font-bold hover:bg-[#E8D09E] transition-all duration-300 whitespace-nowrap"
                >
                  <span>{t('detail.visitCta')}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}