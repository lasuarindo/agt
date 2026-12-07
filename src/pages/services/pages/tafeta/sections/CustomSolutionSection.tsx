import React from 'react'
import { Link } from 'react-router'
import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { ArrowRight, CheckCircle2, Sparkles, Globe, Target, Boxes, Palette } from 'lucide-react'
import type { ServiceData } from '@/pages/services/pages/tafeta/types'

// ============================================================================
// CUSTOM SOLUTION SECTION
// ============================================================================
export default function CustomSolutionSection({ data }: { data: ServiceData }) {
  const { t } = useTranslation('tafeta')
  const { customSolution, color } = data

  const getIcon = (iconName: string) => {
    const icons: Record<string, React.ReactNode> = {
      Target: <Target className="w-6 h-6" />,
      Palette: <Palette className="w-6 h-6" />,
      Boxes: <Boxes className="w-6 h-6" />,
      Globe: <Globe className="w-6 h-6" />
    }
    return icons[iconName] || <CheckCircle2 className="w-6 h-6" />
  }

  return (
    <section className="py-16 md:py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#8C6F3D]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 bg-[#E8D09E]/20 border border-[#E8D09E]/40 px-4 py-2 rounded-full">
              <Sparkles className="w-4 h-4 text-[#8C6F3D]" />
              <span className="text-xs font-bold text-[#8C6F3D] uppercase tracking-widest">{t('ui.customBadge')}</span>
            </div>

            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1A1A1A] leading-tight tracking-tight">
              {customSolution.title}
            </h2>

            <p className="text-gray-600 leading-relaxed text-lg">
              {customSolution.description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {customSolution.features.map((feature: any, idx: number) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex gap-3 p-4 bg-[#FAF8F5] rounded-2xl border border-gray-100 hover:border-[#E8D09E]/40 transition-all"
                >
                  <div className={`w-10 h-10 ${color.bg} ${color.text} rounded-xl flex items-center justify-center shrink-0`}>
                    {getIcon(feature.icon)}
                  </div>
                  <div>
                    <h4 className="font-bold text-[#1A1A1A] mb-1 text-sm">{feature.title}</h4>
                    <p className="text-xs text-gray-600 leading-relaxed">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <Link
              to="/contact"
              className="group inline-flex items-center justify-center gap-2 bg-[#1A1A1A] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#8C6F3D] transition-all duration-300 shadow-lg"
            >
              <span>{t('ui.customQuote')}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-linear-to-br from-[#1A1A1A] to-[#2a2a2a] rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#C5A059]/10 rounded-full blur-3xl" />

              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-2 h-2 bg-[#C5A059] rounded-full animate-pulse" />
                  <span className="text-xs font-bold text-[#C5A059] uppercase tracking-wider">{t('ui.processCustom')}</span>
                </div>

                <h3 className="text-2xl font-bold mb-6">{t('ui.howWeWork')}</h3>

                <div className="space-y-4">
                  {customSolution.process.map((step: string, idx: number) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex items-start gap-4"
                    >
                      <div className="flex flex-col items-center">
                        <div className="w-10 h-10 bg-[#E8D09E]/20 text-[#E8D09E] rounded-full flex items-center justify-center font-bold shrink-0">
                          {idx + 1}
                        </div>
                        {idx < customSolution.process.length - 1 && (
                          <div className="w-0.5 h-8 bg-[#E8D09E]/20 mt-2" />
                        )}
                      </div>
                      <div className="flex-1 pt-2">
                        <p className="text-sm text-gray-300 leading-relaxed">{step}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-white/10">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/5 rounded-xl p-4">
                      <p className="text-2xl font-extrabold text-[#E8D09E] mb-1">3-5</p>
                      <p className="text-xs text-gray-400">{t('ui.proposalDays')}</p>
                    </div>
                    <div className="bg-white/5 rounded-xl p-4">
                      <p className="text-2xl font-extrabold text-[#E8D09E] mb-1">24/7</p>
                      <p className="text-xs text-gray-400">{t('ui.dedicatedSupport')}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
