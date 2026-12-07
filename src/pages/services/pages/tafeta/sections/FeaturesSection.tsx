import React from 'react'
import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { CheckCircle2, QrCode, Shirt, Palette, Droplet } from 'lucide-react'
import type { ServiceData } from '@/pages/services/pages/tafeta/types'

// ============================================================================
// FEATURES SECTION
// ============================================================================
export default function FeaturesSection({ data }: { data: ServiceData }) {
  const { t } = useTranslation('tafeta')
  const { features, color } = data

  const getIcon = (iconName: string) => {
    const icons: Record<string, React.ReactNode> = {
      Shirt: <Shirt className="w-6 h-6" />,
      Droplet: <Droplet className="w-6 h-6" />,
      QrCode: <QrCode className="w-6 h-6" />,
      Palette: <Palette className="w-6 h-6" />
    }
    return icons[iconName] || <Shirt className="w-6 h-6" />
  }

  return (
    <section className="py-16 md:py-24 bg-[#FAF8F5] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <p className={`text-xs font-bold ${color.text} uppercase tracking-widest`}>{t('ui.featuresEyebrow')}</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1A1A1A] tracking-tight">
            {t('ui.featuresTitlePre')} <span className={`text-transparent bg-clip-text bg-linear-to-r ${color.gradient}`}>{t('ui.featuresTitleHighlight')}</span>
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            {t('ui.featuresSubtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature: any, idx: number) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative bg-white rounded-3xl border border-gray-100 hover:border-[#E8D09E]/40 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden p-8"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className={`w-14 h-14 ${color.bg} ${color.text} rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                  {getIcon(feature.icon)}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#1A1A1A] mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">{t('ui.detailTech')}</p>
                <div className="grid grid-cols-2 gap-2">
                  {feature.details.map((detail: string, dIdx: number) => (
                    <div key={dIdx} className="flex items-center gap-2">
                      <CheckCircle2 className={`w-4 h-4 ${color.text} shrink-0`} />
                      <span className="text-xs text-gray-600">{detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
