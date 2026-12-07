import { CheckCircle2, Database, QrCode, ShieldAlert, Sparkles } from 'lucide-react'
import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import ServiceCtaCard from '@/pages/services/components/ServiceCtaCard'

// ============================================================================
// DETAIL SECTION: Hologram dengan QR (Pewarnaan disesuaikan ke brand gold/brown)
// ============================================================================
export default function HologramDetail() {
  const { t } = useTranslation('services')
  const features = t('hologram.features', { returnObjects: true }) as { title: string; desc: string }[]
  const benefits = t('hologram.benefits', { returnObjects: true }) as string[]
  const featureIcons = [
    <Sparkles className="w-5 h-5" />,
    <QrCode className="w-5 h-5" />,
    <ShieldAlert className="w-5 h-5" />,
    <Database className="w-5 h-5" />
  ]

  return (
    <section id="hologram" className="py-16 md:py-24 bg-[#FAF8F5] relative overflow-hidden scroll-mt-20">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 bg-[#E8D09E]/30 border border-[#E8D09E]/50 px-4 py-2 rounded-full">
              <Sparkles className="w-4 h-4 text-[#8C6F3D]" />
              <span className="text-xs font-bold text-[#8C6F3D] uppercase tracking-widest">{t('hologram.badge')}</span>
            </div>

            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1A1A1A] leading-tight tracking-tight">
              {t('hologram.titlePre')} <span className="text-transparent bg-clip-text bg-linear-to-r from-[#8C6F3D] to-[#C5A059]">{t('hologram.titleHighlight')}</span>
            </h2>

            <p className="text-gray-600 leading-relaxed text-lg">
              {t('hologram.desc')}
            </p>

            <div className="space-y-4">
              {features.map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex gap-4 p-4 bg-white rounded-2xl border border-gray-100 hover:border-[#E8D09E]/60 hover:shadow-sm transition-all"
                >
                  <div className="w-10 h-10 bg-[#E8D09E]/30 text-[#8C6F3D] rounded-xl flex items-center justify-center shrink-0">
                    {featureIcons[idx]}
                  </div>
                  <div>
                    <h4 className="font-bold text-[#1A1A1A] mb-1">{feature.title}</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="bg-linear-to-br from-[#1A1A1A] to-[#2a2a2a] rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#C5A059]/10 rounded-full blur-3xl" />

              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-2 h-2 bg-[#C5A059] rounded-full animate-pulse" />
                  <span className="text-xs font-bold text-[#C5A059] uppercase tracking-wider">{t('hologram.exampleVerification')}</span>
                </div>

                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-linear-to-br from-[#C5A059] to-[#8C6F3D] rounded-xl flex items-center justify-center">
                      <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">{t('hologram.verifiedProduct')}</p>
                      <p className="text-white font-bold">{t('hologram.productName')}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white/5 rounded-xl p-3">
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider">{t('hologram.codeLabel')}</p>
                      <p className="text-sm font-mono font-bold text-[#E8D09E]">AG-7J1DG</p>
                    </div>
                    <div className="bg-white/5 rounded-xl p-3">
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider">{t('hologram.statusLabel')}</p>
                      <div className="flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4 text-[#C5A059]" />
                        <p className="text-sm font-bold text-[#E8D09E]">{t('hologram.original')}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-[#E8D09E]/30 shadow-sm">
              <h4 className="font-bold text-[#1A1A1A] mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#8C6F3D]" />
                {t('hologram.benefitsTitle')}
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-start gap-2 p-2">
                    <div className="w-1.5 h-1.5 bg-[#C5A059] rounded-full mt-2 shrink-0" />
                    <span className="text-sm text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <ServiceCtaCard
              to="/services/hologram"
              title={t('hologram.ctaTitle')}
              desc={t('hologram.ctaDesc')}
              delay={features.length * 0.1}
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}