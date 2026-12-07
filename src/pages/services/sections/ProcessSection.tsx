import { motion } from 'motion/react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import {
  ArrowRight,
  Boxes,
  Clock,
  FileCheck,
  Handshake,
  Lightbulb,
  Package,
  Sparkles,
  Users,
  Zap
} from 'lucide-react'

// ============================================================================
// PROCESS SECTION
// ============================================================================
export default function ProcessSection() {
  const { t } = useTranslation('services')
  const steps = t('process.steps', { returnObjects: true }) as { title: string; desc: string; duration: string; highlight?: boolean }[]
  const support = t('process.support', { returnObjects: true }) as { title: string; desc: string }[]
  const stepIcons = [
    <Handshake className="w-6 h-6" />,
    <Lightbulb className="w-6 h-6" />,
    <Sparkles className="w-6 h-6" />,
    <FileCheck className="w-6 h-6" />,
    <Boxes className="w-6 h-6" />,
    <Package className="w-6 h-6" />
  ]
  const supportIcons = [
    <Handshake className="w-5 h-5" />,
    <Users className="w-5 h-5" />,
    <Lightbulb className="w-5 h-5" />
  ]

  return (
    <section className="py-16 md:py-24 bg-white relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#8C6F3D]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <div className="inline-flex items-center gap-2 bg-[#FAF8F5] border border-[#E8D09E]/40 px-4 py-2 rounded-full">
            <Zap className="w-4 h-4 text-[#8C6F3D]" />
            <span className="text-xs font-bold text-[#8C6F3D] uppercase tracking-widest">{t('process.eyebrow')}</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1A1A1A] tracking-tight">
            {t('process.titlePre')} <span className="text-transparent bg-clip-text bg-linear-to-r from-[#8C6F3D] to-[#C5A059]">{t('process.titleHighlight')}</span>
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            {t('process.subtitle')}
          </p>
        </motion.div>

        {/* Timeline Steps */}
        <div className="relative max-w-5xl mx-auto">
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-linear-to-b from-[#C5A059] via-[#E8D09E] to-transparent" />

          <div className="space-y-6 lg:space-y-12">
            {steps.map((step, idx) => {
              const isLeft = idx % 2 === 0
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className={`relative flex items-start gap-6 lg:gap-0 ${
                    isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  <div className={`absolute left-6 lg:left-1/2 lg:-translate-x-1/2 w-12 h-12 bg-white border-2 ${
                    step.highlight ? 'border-[#C5A059] scale-110' : 'border-[#E8D09E]/50'
                  } rounded-xl flex items-center justify-center ${
                    step.highlight ? 'text-[#8C6F3D]' : 'text-gray-400'
                  } shadow-md z-10`}>
                    {stepIcons[idx]}
                  </div>

                  <div className={`pl-20 lg:pl-0 lg:w-1/2 ${isLeft ? 'lg:pr-12' : 'lg:pl-12'}`}>
                    <div className={`bg-white rounded-2xl p-6 border ${
                      step.highlight ? 'border-[#E8D09E]/50 shadow-lg' : 'border-gray-100 shadow-sm'
                    } hover:shadow-xl transition-shadow`}>
                      <div className="flex items-center gap-2 mb-3 flex-wrap">
                        <span className="text-xs font-extrabold text-[#C5A059] bg-[#E8D09E]/20 px-2.5 py-1 rounded-md tracking-wider">
                          {t('process.stagePrefix')} {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="text-xs font-bold text-gray-500 bg-gray-100 px-2.5 py-1 rounded-md">
                          {step.duration}
                        </span>
                        {step.highlight && (
                          <span className="text-[10px] font-bold text-[#8C6F3D] bg-[#E8D09E]/20 px-2 py-0.5 rounded-full uppercase tracking-wider">
                            {t('process.milestone')}
                          </span>
                        )}
                      </div>
                      <h3 className="font-bold text-[#1A1A1A] text-lg mb-2">{step.title}</h3>
                      <p className="text-sm text-gray-600 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Support Services */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-20"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-[#1A1A1A] mb-2">
              {t('process.supportTitle')} <span className="text-transparent bg-clip-text bg-linear-to-r from-[#8C6F3D] to-[#C5A059]">{t('process.supportHighlight')}</span>
            </h3>
            <p className="text-gray-500">{t('process.supportSubtitle')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {support.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group flex gap-4 p-5 bg-[#FAF8F5] rounded-2xl border border-gray-100 hover:border-[#E8D09E]/40 hover:shadow-md transition-all"
              >
                <div className="w-10 h-10 bg-[#E8D09E]/30 text-[#8C6F3D] rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  {supportIcons[idx]}
                </div>
                <div>
                  <h4 className="font-bold text-[#1A1A1A] mb-1 text-sm">{service.title}</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">{service.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Timeline Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-12 max-w-3xl mx-auto"
        >
          <div className="bg-linear-to-r from-[#FAF8F5] to-white rounded-2xl border border-dashed border-[#E8D09E]/60 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#E8D09E]/30 text-[#8C6F3D] rounded-xl flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-[#1A1A1A] text-sm">{t('process.totalTimeLabel')}</p>
                <p className="text-xs text-gray-600">{t('process.totalTimeValue')}</p>
              </div>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#8C6F3D] hover:text-[#C5A059] transition-colors shrink-0"
            >
              <span>{t('process.startConsult')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
