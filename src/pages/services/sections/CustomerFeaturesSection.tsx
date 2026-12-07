import {
  ArrowUpRight,
  Bell,
  Heart,
  Lightbulb,
  MapPin,
  Megaphone,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users
} from 'lucide-react'
import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

// ============================================================================
// CUSTOMER FEATURES SECTION - Warna disesuaikan dengan brand color
// ============================================================================
export default function CustomerFeaturesSection() {
  const { t } = useTranslation('services')
  const features = t('customerFeatures.features', { returnObjects: true }) as { title: string; desc: string }[]
  const featureIcons = [
    <Users className="w-6 h-6" />,
    <Megaphone className="w-6 h-6" />,
    <Heart className="w-6 h-6" />,
    <MapPin className="w-6 h-6" />,
    <ShieldCheck className="w-6 h-6" />,
    <Bell className="w-6 h-6" />,
    <Lightbulb className="w-6 h-6" />,
    <TrendingUp className="w-6 h-6" />
  ]

  const colorMap = {
    primary: { bg: 'bg-[#E8D09E]', text: 'text-[#8C6F3D]', hover: 'hover:bg-[#E8D09E]/50' },
    secondary: { bg: 'bg-[#C5A059]', text: 'text-[#6b5530]', hover: 'hover:bg-[#C5A059]/30' },
    accent: { bg: 'bg-[#8C6F3D]', text: 'text-[#5a4a2a]', hover: 'hover:bg-[#8C6F3D]/30' },
    deep: { bg: 'bg-[#E8D09E]', text: 'text-[#8C6F3D]', hover: 'hover:bg-[#E8D09E]/60' }
  }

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
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/10 px-4 py-2 rounded-full">
            <Sparkles className="w-4 h-4 text-[#E8D09E]" />
            <span className="text-xs font-bold text-[#E8D09E] uppercase tracking-widest">{t('customerFeatures.eyebrow')}</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            {t('customerFeatures.titlePre')} <span className="text-transparent bg-clip-text bg-linear-to-r from-[#E8D09E] to-[#C5A059]">{t('customerFeatures.titleHighlight')}</span>
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            {t('customerFeatures.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature, idx) => {
            const colors = colorMap[(['primary','secondary','accent','deep'] as const)[idx % 4]]
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-6 hover:bg-white/10 hover:border-[#E8D09E]/30 transition-all"
              >
                <div className="relative z-10">
                  <div className={`w-12 h-12 ${colors.bg} ${colors.text} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    {featureIcons[idx]}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{feature.desc}</p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* ROI Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 bg-linear-to-r from-[#C5A059]/20 to-[#8C6F3D]/20 backdrop-blur-sm border border-[#E8D09E]/30 rounded-3xl p-8"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">{t('customerFeatures.roiTitle')}</h3>
              <p className="text-gray-300">{t('customerFeatures.roiDesc')}</p>
            </div>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 bg-[#C5A059] text-[#1A1A1A] px-6 py-3 rounded-xl font-bold hover:bg-[#E8D09E] transition-all shrink-0"
            >
              <span>{t('customerFeatures.roiCta')}</span>
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}