import { Link } from 'react-router'
import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { ArrowRight, CheckCircle2, Smartphone, Code2, Shirt, Palette } from 'lucide-react'
import type { ServiceData } from '@/pages/services/pages/tafeta/types'

// ============================================================================
// PRICING SECTION
// ============================================================================
export default function PricingSection({ data }: { data: ServiceData }) {
  const { t } = useTranslation('tafeta')
  const { pricing, color } = data

  return (
    <section className="py-16 md:py-24 bg-[#FAF8F5] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#8C6F3D]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12 space-y-4"
        >
          <div className="inline-flex items-center gap-2 bg-white border border-[#E8D09E]/40 px-4 py-2 rounded-full">
            <span className={`text-xs font-bold ${color.text} uppercase tracking-widest`}>{t('ui.pricingBadge')}</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1A1A1A] tracking-tight">
            {pricing.title}
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            {pricing.description}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12">
          {pricing.packages.map((pkg: any, idx: number) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`group relative bg-white rounded-3xl border ${
                pkg.popular ? 'border-[#C5A059] shadow-2xl' : 'border-gray-100 shadow-sm'
              } hover:shadow-2xl transition-all duration-300 overflow-hidden ${
                pkg.popular ? 'md:-translate-y-4' : ''
              }`}
            >
              {pkg.popular && (
                <div className="absolute top-0 right-0 bg-linear-to-r from-[#C5A059] to-[#8C6F3D] text-white text-xs font-bold px-4 py-1.5 rounded-bl-xl shadow-md">
                  ⭐ {pkg.highlight}
                </div>
              )}

              <div className={`p-8 pb-6 ${pkg.popular ? 'bg-linear-to-br from-[#1A1A1A] to-[#2a2a2a] text-white' : 'bg-white'}`}>
                {!pkg.popular && pkg.highlight && (
                  <span className="inline-block text-xs font-bold text-[#8C6F3D] bg-[#E8D09E]/20 px-3 py-1 rounded-full mb-3">
                    {pkg.highlight}
                  </span>
                )}

                <h3 className={`text-2xl font-bold mb-2 ${pkg.popular ? 'text-white' : 'text-[#1A1A1A]'}`}>
                  {pkg.name}
                </h3>
                <p className={`text-sm mb-6 ${pkg.popular ? 'text-gray-300' : 'text-gray-500'}`}>
                  {pkg.description}
                </p>

                <div className="mb-6">
                  <div>
                    <p className={`text-4xl font-extrabold ${pkg.popular ? 'text-[#E8D09E]' : 'text-[#1A1A1A]'}`}>
                      {pkg.price}
                    </p>
                    <p className={`text-xs mt-1 ${pkg.popular ? 'text-gray-400' : 'text-gray-500'}`}>
                      {pkg.priceNote}
                    </p>
                  </div>
                </div>

                <Link
                  to="/contact"
                  className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold transition-all duration-300 ${
                    pkg.popular
                      ? 'bg-[#C5A059] text-[#1A1A1A] hover:bg-[#E8D09E] shadow-lg hover:shadow-[#C5A059]/30'
                      : 'bg-[#1A1A1A] text-white hover:bg-[#8C6F3D]'
                  }`}
                >
                  <span>{pkg.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="p-8 pt-6">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">
                  {t('ui.whatYouGet')}
                </p>
                <div className="space-y-3">
                  {pkg.features.map((feature: any, fIdx: number) => (
                    <div key={fIdx} className="flex items-start gap-2.5">
                      {feature.included ? (
                        <CheckCircle2 className={`w-5 h-5 ${color.text} shrink-0 mt-0.5`} />
                      ) : (
                        <div className="w-5 h-5 rounded-full border-2 border-gray-200 shrink-0 mt-0.5" />
                      )}
                      <span className={`text-sm ${feature.included ? 'text-gray-700' : 'text-gray-400 line-through'}`}>
                        {feature.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {pricing.addons && pricing.addons.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto"
          >
            <div className="bg-white rounded-3xl border border-[#E8D09E]/30 p-8 shadow-sm">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-[#1A1A1A] mb-2">{t('ui.addonsTitle')}</h3>
                <p className="text-gray-500">{t('ui.addonsSubtitle')}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {pricing.addons.map((addon: any, idx: number) => (
                  <div
                    key={idx}
                    className="flex items-start gap-4 p-4 bg-[#FAF8F5] rounded-2xl hover:bg-[#E8D09E]/10 transition-colors"
                  >
                    <div className={`w-12 h-12 ${color.bg} ${color.text} rounded-xl flex items-center justify-center shrink-0`}>
                      {addon.icon === 'Palette' && <Palette className="w-6 h-6" />}
                      {addon.icon === 'Shirt' && <Shirt className="w-6 h-6" />}
                      {addon.icon === 'Smartphone' && <Smartphone className="w-6 h-6" />}
                      {addon.icon === 'Code2' && <Code2 className="w-6 h-6" />}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-[#1A1A1A] mb-1">{addon.title}</h4>
                      <p className="text-sm text-gray-600 mb-2">{addon.description}</p>
                      <p className={`text-sm font-bold ${color.text}`}>{addon.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <p className="text-sm text-gray-500 italic">
            {t('ui.notePrefix')} {pricing.note}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
