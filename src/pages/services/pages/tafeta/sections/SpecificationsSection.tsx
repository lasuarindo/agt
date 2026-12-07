import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import type { ServiceData } from '@/pages/services/pages/tafeta/types'

// ============================================================================
// SPECIFICATIONS SECTION
// ============================================================================
export default function SpecificationsSection({ data }: { data: ServiceData }) {
  const { t } = useTranslation('tafeta')
  const { specifications, color } = data

  return (
    <section className="py-16 md:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12 space-y-4"
        >
          <p className={`text-xs font-bold ${color.text} uppercase tracking-widest`}>{t('ui.specsEyebrow')}</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1A1A1A] tracking-tight">
            {specifications.title}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto bg-[#FAF8F5] rounded-3xl border border-[#E8D09E]/30 overflow-hidden"
        >
          {specifications.items.map((spec: any, idx: number) => (
            <div
              key={idx}
              className={`flex items-center justify-between p-5 ${
                idx !== specifications.items.length - 1 ? 'border-b border-gray-100' : ''
              } hover:bg-white transition-colors`}
            >
              <span className="text-sm font-medium text-gray-600">{spec.label}</span>
              <span className="text-sm font-bold text-[#1A1A1A]">{spec.value}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
