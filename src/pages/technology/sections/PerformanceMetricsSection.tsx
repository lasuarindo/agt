import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { Database, Zap, Hash, Layers, QrCode, ShieldCheck, TrendingUp } from 'lucide-react'
import SectionEyebrow from '@/pages/technology/components/SectionEyebrow'

// ============================================================================
// PERFORMANCE METRICS SECTION
// ============================================================================
export default function PerformanceMetricsSection() {
  const { t } = useTranslation('technology')
  const metricIcons = [
    <Database className="w-6 h-6" />,
    <Zap className="w-6 h-6" />,
    <Hash className="w-6 h-6" />,
    <Layers className="w-6 h-6" />,
    <QrCode className="w-6 h-6" />,
    <ShieldCheck className="w-6 h-6" />
  ]
  const metricValues = [
    { value: '100', suffix: 'M' },
    { value: '15', suffix: 'x' },
    { value: '32', suffix: 'char' },
    { value: '5', suffix: '' },
    { value: '25', suffix: '%' },
    { value: 'ISO', suffix: '' }
  ]
  const metrics = (t('performance.metrics', { returnObjects: true }) as { label: string; desc: string }[])
    .map((m, idx) => ({ ...m, ...metricValues[idx], icon: metricIcons[idx] }))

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
          <SectionEyebrow tone="light" icon={<TrendingUp className="w-4 h-4 text-[#8C6F3D]" />} label={t('performance.eyebrow')} />

          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1A1A1A] tracking-tight">
            {t('performance.titlePre')} <span className="text-transparent bg-clip-text bg-linear-to-r from-[#8C6F3D] to-[#C5A059]">{t('performance.titleHighlight')}</span>
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            {t('performance.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {metrics.map((metric, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group bg-white rounded-3xl p-6 border border-[#E8D09E]/30 hover:border-[#C5A059]/50 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-12 h-12 bg-[#E8D09E]/30 text-[#8C6F3D] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                {metric.icon}
              </div>
              <p className="text-3xl md:text-4xl font-extrabold text-[#1A1A1A] mb-1 tracking-tight">
                {metric.value} <span className="text-[#8C6F3D]">{metric.suffix}</span>
              </p>
              <p className="text-sm font-bold text-[#8C6F3D] mb-2">{metric.label}</p>
              <p className="text-xs text-gray-500">{metric.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
