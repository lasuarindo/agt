import { CheckCircle2, Eye, Globe, Shield, Target, TrendingUp, Users } from 'lucide-react'
import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import IconByName from '@/pages/services/pages/hologram/components/IconByName'
import type { ServiceData } from '@/pages/services/pages/hologram/types'

/**
 * Hologram benefits — 3-column icon cards.
 */
export default function BenefitsSection({ data }: { data: ServiceData }) {
  const { t } = useTranslation('hologram')
  const { benefits, color } = data

  const icons: Record<string, ReactNode> = {
    Shield: <Shield className="w-6 h-6" />,
    Users: <Users className="w-6 h-6" />,
    TrendingUp: <TrendingUp className="w-6 h-6" />,
    Eye: <Eye className="w-6 h-6" />,
    Globe: <Globe className="w-6 h-6" />,
    Target: <Target className="w-6 h-6" />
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
          <p className={`text-xs font-bold ${color.text} uppercase tracking-widest`}>{t('ui.benefitsEyebrow')}</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1A1A1A] tracking-tight">
            {benefits.title}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.items.map((benefit: any, idx: number) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group relative bg-white rounded-3xl border border-gray-100 hover:border-[#E8D09E]/40 shadow-sm hover:shadow-lg transition-all duration-300 p-6"
            >
              <div className={`w-12 h-12 ${color.bg} ${color.text} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <IconByName name={benefit.icon} icons={icons} fallback={<CheckCircle2 className="w-6 h-6" />} />
              </div>
              <h3 className="font-bold text-[#1A1A1A] mb-2">{benefit.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}