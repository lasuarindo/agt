import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { ScanLine, Server, AlertTriangle, CheckCircle2, Zap, ArrowRight, Clock } from 'lucide-react'
import SectionEyebrow from '@/pages/technology/components/SectionEyebrow'

// ============================================================================
// HOW IT WORKS - Verification Flow
// ============================================================================
export default function VerificationFlowSection() {
  const { t } = useTranslation('technology')
  const stepIcons = [
    <ScanLine className="w-6 h-6" />,
    <Server className="w-6 h-6" />,
    <AlertTriangle className="w-6 h-6" />,
    <CheckCircle2 className="w-6 h-6" />
  ]
  const steps = (t('verification.steps', { returnObjects: true }) as { title: string; desc: string; detail: string; duration: string }[])
    .map((step, idx) => ({ ...step, icon: stepIcons[idx], num: String(idx + 1).padStart(2, '0') }))

  return (
    <section className="py-16 md:py-24 bg-linear-to-br from-[#1A1A1A] to-[#2a2a2a] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#8C6F3D]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <SectionEyebrow tone="dark" icon={<Zap className="w-4 h-4 text-[#E8D09E]" />} label={t('verification.eyebrow')} />

          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            {t('verification.titlePre')} <span className="text-transparent bg-clip-text bg-linear-to-r from-[#E8D09E] to-[#C5A059]">{t('verification.titleHighlight')}</span>
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            {t('verification.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-6 hover:bg-white/10 hover:border-[#E8D09E]/30 transition-all"
            >
              <div className="absolute top-4 right-4 text-5xl font-extrabold text-white/5 group-hover:text-[#E8D09E]/10 transition-colors">
                {step.num}
              </div>

              <div className="relative z-10">
                <div className="w-12 h-12 bg-[#E8D09E]/20 text-[#E8D09E] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  {step.icon}
                </div>

                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-bold text-[#E8D09E] bg-[#E8D09E]/20 px-2 py-0.5 rounded">
                    {step.duration}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-3">{step.desc}</p>
                <p className="text-xs text-gray-500 leading-relaxed pt-3 border-t border-white/10">{step.detail}</p>
              </div>

              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 -translate-y-1/2 z-20">
                  <ArrowRight className="w-6 h-6 text-[#C5A059]" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl px-6 py-4">
            <Clock className="w-5 h-5 text-[#E8D09E]" />
            <div className="text-left">
              <p className="text-xs text-gray-400 uppercase tracking-wider">{t('verification.totalLabel')}</p>
              <p className="text-2xl font-extrabold text-white">{t('verification.totalValue')}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
