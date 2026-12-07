import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { CheckCircle2 } from 'lucide-react'
import type { ServiceData } from '@/pages/services/pages/tafeta/types'

// ============================================================================
// OVERVIEW SECTION
// ============================================================================
export default function OverviewSection({ data }: { data: ServiceData }) {
  const { t } = useTranslation('tafeta')
  const { overview, color } = data

  return (
    <section className="py-16 md:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-6"
          >
            <div>
              <p className={`text-xs font-bold ${color.text} uppercase tracking-widest mb-3`}>{t('ui.overviewLabel')}</p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#1A1A1A] leading-tight tracking-tight mb-6">
                {overview.title}
              </h2>
            </div>

            <div className="space-y-4">
              {overview.description.map((paragraph: string, idx: number) => (
                <p key={idx} className="text-gray-600 leading-relaxed text-lg">
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div className={`${color.bg} rounded-3xl p-6 border ${color.border} sticky top-24`}>
              <h4 className="font-bold text-[#1A1A1A] mb-4 flex items-center gap-2">
                <CheckCircle2 className={`w-5 h-5 ${color.text}`} />
                {t('ui.highlightsTitle')}
              </h4>
              <div className="space-y-3">
                {overview.highlights.map((highlight: string, idx: number) => (
                  <div key={idx} className="flex items-start gap-2">
                    <div className={`w-1.5 h-1.5 ${color.text.replace('text-', 'bg-')} rounded-full mt-2 shrink-0`} />
                    <span className="text-sm text-gray-700">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
