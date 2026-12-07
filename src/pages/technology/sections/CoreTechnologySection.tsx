import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { Shield, Server, Hash, Lock, AlertTriangle, ShieldAlert } from 'lucide-react'
import SectionEyebrow from '@/pages/technology/components/SectionEyebrow'

// ============================================================================
// CORE TECHNOLOGY - 5 Lapis Keamanan (warna brand gold/brown)
// ============================================================================
export default function CoreTechnologySection() {
  const { t } = useTranslation('technology')
  const layerIcons = [
    <Server className="w-6 h-6" />,
    <Hash className="w-6 h-6" />,
    <Lock className="w-6 h-6" />,
    <AlertTriangle className="w-6 h-6" />,
    <ShieldAlert className="w-6 h-6" />
  ]
  const layerStyles = [
    { gradient: 'from-[#8C6F3D]/10 to-[#C5A059]/5', iconBg: 'bg-[#E8D09E]/40', iconColor: 'text-[#8C6F3D]', accentBorder: 'border-[#E8D09E]/40' },
    { gradient: 'from-[#C5A059]/15 to-[#E8D09E]/5', iconBg: 'bg-[#C5A059]/20', iconColor: 'text-[#6b5530]', accentBorder: 'border-[#C5A059]/30' },
    { gradient: 'from-[#6b5530]/10 to-[#8C6F3D]/5', iconBg: 'bg-[#8C6F3D]/20', iconColor: 'text-[#5a4a2a]', accentBorder: 'border-[#8C6F3D]/30' },
    { gradient: 'from-[#5a4a2a]/10 to-[#6b5530]/5', iconBg: 'bg-[#6b5530]/20', iconColor: 'text-[#5a4a2a]', accentBorder: 'border-[#6b5530]/30' },
    { gradient: 'from-[#E8D09E]/30 to-[#FAF8F5]', iconBg: 'bg-[#E8D09E]/50', iconColor: 'text-[#8C6F3D]', accentBorder: 'border-[#E8D09E]/60' }
  ]
  const layers = (t('core.layers', { returnObjects: true }) as { title: string; subtitle: string; desc: string; specs: { label: string; value: string }[] }[])
    .map((layer, idx) => ({ ...layer, ...layerStyles[idx], icon: layerIcons[idx], num: String(idx + 1).padStart(2, '0') }))

  return (
    <section className="py-16 md:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <SectionEyebrow tone="cream" icon={<Shield className="w-4 h-4 text-[#8C6F3D]" />} label={t('core.eyebrow')} />
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1A1A1A] tracking-tight">
            {t('core.titlePre')} <span className="text-transparent bg-clip-text bg-linear-to-r from-[#8C6F3D] to-[#C5A059]">{t('core.titleHighlight')}</span>
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            {t('core.subtitle')}
          </p>
        </motion.div>

        <div className="space-y-6">
          {layers.map((layer, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`group relative bg-white rounded-3xl border ${layer.accentBorder} hover:border-[#C5A059]/60 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden p-8 md:p-10`}
            >
              <div className={`absolute inset-0 bg-linear-to-br ${layer.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-8">
                  <div className="flex items-start gap-4 mb-6">
                    <div className={`w-14 h-14 ${layer.iconBg} ${layer.iconColor} rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                      {layer.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-xs font-extrabold text-[#8C6F3D] bg-[#E8D09E]/20 px-2.5 py-1 rounded-md tracking-wider">
                          {t('core.layerPrefix')} {layer.num}
                        </span>
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                          {layer.subtitle}
                        </span>
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold text-[#1A1A1A] mb-3">
                        {layer.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed text-base">
                        {layer.desc}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-4">
                  <div className="bg-white/50 backdrop-blur-sm rounded-2xl border border-gray-100 p-5">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">
                      {t('core.specTitle')}
                    </p>
                    <div className="space-y-3">
                      {layer.specs.map((spec, sIdx) => (
                        <div key={sIdx} className="flex items-center justify-between pb-3 border-b border-gray-100 last:border-0 last:pb-0">
                          <span className="text-xs text-gray-500 font-medium">{spec.label}</span>
                          <span className="text-sm font-bold text-[#1A1A1A]">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}