import { Layers, Lightbulb, QrCode, Tag, Target } from 'lucide-react'
import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import ServiceCtaCard from '@/pages/services/components/ServiceCtaCard'

// ============================================================================
// DETAIL SECTION: Label Tafeta dengan QR (sudah brand color, sedikit refinement)
// ============================================================================
export default function TafetaLabelDetail() {
  const { t } = useTranslation('services')
  const features = t('tafeta.features', { returnObjects: true }) as { title: string; desc: string }[]
  const featureIcons = [
    <Tag className="w-5 h-5" />,
    <QrCode className="w-5 h-5" />,
    <Layers className="w-5 h-5" />,
    <Target className="w-5 h-5" />
  ]

  return (
    <section id="tafeta" className="py-16 md:py-24 bg-white relative overflow-hidden scroll-mt-20">
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:order-2 space-y-6"
          >
            <div className="inline-flex items-center gap-2 bg-[#E8D09E]/20 border border-[#E8D09E]/40 px-4 py-2 rounded-full">
              <Tag className="w-4 h-4 text-[#8C6F3D]" />
              <span className="text-xs font-bold text-[#8C6F3D] uppercase tracking-widest">{t('tafeta.badge')}</span>
            </div>

            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1A1A1A] leading-tight tracking-tight">
              {t('tafeta.titlePre')} <span className="text-transparent bg-clip-text bg-linear-to-r from-[#8C6F3D] to-[#C5A059]">{t('tafeta.titleHighlight')}</span>
            </h2>

            <p className="text-gray-600 leading-relaxed text-lg">
              {t('tafeta.desc')}
            </p>

            <div className="space-y-4">
              {features.map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex gap-4 p-4 bg-[#FAF8F5] rounded-2xl border border-gray-100 hover:border-[#E8D09E]/40 hover:shadow-sm transition-all"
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

            <div className="bg-linear-to-br from-[#1A1A1A] to-[#2a2a2a] rounded-2xl p-6 text-white">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-[#E8D09E]/20 text-[#E8D09E] rounded-xl flex items-center justify-center shrink-0">
                  <Lightbulb className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold mb-2">{t('tafeta.whyTitle')}</h4>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {t('tafeta.whyDesc')}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Left Visual */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:order-1 space-y-6"
          >
            <div className="bg-linear-to-br from-[#FAF8F5] to-white rounded-3xl p-8 border border-[#E8D09E]/30 shadow-sm">
              <div className="space-y-4">
                <div className="bg-white rounded-2xl p-6 border border-gray-100">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-[#E8D09E]/30 text-[#8C6F3D] rounded-xl flex items-center justify-center">
                      <Tag className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">{t('tafeta.specTitle')}</p>
                      <p className="font-bold text-[#1A1A1A]">{t('tafeta.specName')}</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {[
                      { label: t('tafeta.specMaterial'), value: t('tafeta.specMaterialValue') },
                      { label: t('tafeta.specPrinting'), value: t('tafeta.specPrintingValue') },
                      { label: t('tafeta.specSize'), value: t('tafeta.specSizeValue') },
                      { label: t('tafeta.specIntegration'), value: t('tafeta.specIntegrationValue') }
                    ].map((spec, idx) => (
                      <div key={idx} className="flex items-center justify-between p-2 bg-[#FAF8F5] rounded-lg">
                        <span className="text-xs text-gray-500 font-medium">{spec.label}</span>
                        <span className="text-sm font-bold text-[#1A1A1A]">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-linear-to-br from-[#C5A059] to-[#8C6F3D] rounded-2xl p-5 text-white">
                    <p className="text-3xl font-extrabold mb-1">100%</p>
                    <p className="text-xs text-white/80 uppercase tracking-wider">{t('tafeta.customDesign')}</p>
                  </div>
                  <div className="bg-white rounded-2xl p-5 border border-[#E8D09E]/30">
                    <p className="text-3xl font-extrabold text-[#1A1A1A] mb-1">ISO</p>
                    <p className="text-xs text-gray-500 uppercase tracking-wider">18004:2015</p>
                  </div>
                </div>
              </div>
            </div>

            <ServiceCtaCard
              to="/services/tafeta"
              title={t('tafeta.ctaTitle')}
              desc={t('tafeta.ctaDesc')}
              delay={features.length * 0.1}
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}