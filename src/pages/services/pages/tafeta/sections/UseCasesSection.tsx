import React from 'react'
import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { Tag, Award, Shirt, Scissors } from 'lucide-react'
import type { ServiceData } from '@/pages/services/pages/tafeta/types'

// ============================================================================
// USE CASES / INDUSTRIES SECTION
// ============================================================================
export default function UseCasesSection({ data }: { data: ServiceData }) {
  const { t } = useTranslation('tafeta')
  const { useCases, color } = data

  const getIcon = (iconName: string) => {
    const icons: Record<string, React.ReactNode> = {
      Award: <Award className="w-6 h-6" />,
      Shirt: <Shirt className="w-6 h-6" />,
      Tag: <Tag className="w-6 h-6" />,
      Scissors: <Scissors className="w-6 h-6" />
    }
    return icons[iconName] || <Shirt className="w-6 h-6" />
  }

  return (
    <section className="py-16 md:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <p className={`text-xs font-bold ${color.text} uppercase tracking-widest`}>{t('ui.industriesEyebrow')}</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1A1A1A] tracking-tight">
            {useCases.title}
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            {useCases.description}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {useCases.industries.map((industry: any, idx: number) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative bg-[#FAF8F5] rounded-3xl border border-gray-100 hover:border-[#E8D09E]/40 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden p-8"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className={`w-14 h-14 ${color.bg} ${color.text} rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                  {getIcon(industry.icon)}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#1A1A1A] mb-2">{industry.name}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{industry.description}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100">
                <div className="flex flex-wrap gap-2">
                  {industry.examples.map((example: string, eIdx: number) => (
                    <span
                      key={eIdx}
                      className="text-xs font-semibold text-gray-600 bg-white px-3 py-1.5 rounded-full border border-gray-100"
                    >
                      {example}
                    </span>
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
