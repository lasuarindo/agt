import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { Database, Lock, QrCode, BarChart3, Server, Sparkles, CheckCircle2 } from 'lucide-react'
import SectionEyebrow from '@/pages/technology/components/SectionEyebrow'

// ============================================================================
// TECHNOLOGY STACK
// ============================================================================
export default function TechnologyStackSection() {
  const { t } = useTranslation('technology')
  const techIcons = [
    <Database className="w-6 h-6" />,
    <Lock className="w-6 h-6" />,
    <QrCode className="w-6 h-6" />,
    <BarChart3 className="w-6 h-6" />
  ]
  const techStyles = [
    { gradient: 'from-[#8C6F3D]/10 to-[#C5A059]/5', iconBg: 'bg-[#E8D09E]/40', iconColor: 'text-[#8C6F3D]', accentBorder: 'border-[#E8D09E]/40', size: 'large' },
    { gradient: 'from-[#C5A059]/15 to-[#E8D09E]/5', iconBg: 'bg-[#C5A059]/20', iconColor: 'text-[#6b5530]', accentBorder: 'border-[#C5A059]/30', size: 'small' },
    { gradient: 'from-[#6b5530]/10 to-[#8C6F3D]/5', iconBg: 'bg-[#8C6F3D]/20', iconColor: 'text-[#5a4a2a]', accentBorder: 'border-[#8C6F3D]/30', size: 'small' },
    { gradient: 'from-[#E8D09E]/30 to-[#FAF8F5]', iconBg: 'bg-[#E8D09E]/50', iconColor: 'text-[#8C6F3D]', accentBorder: 'border-[#E8D09E]/60', size: 'large' }
  ]
  const technologies = (t('stack.technologies', { returnObjects: true }) as { title: string; subtitle?: string; desc: string; features?: string[]; stats?: { value: string; label: string }[] }[])
    .map((tech, idx) => ({ ...tech, ...techStyles[idx], icon: techIcons[idx] }))

  /* [COMING SOON - BELUM ADA DI PROPOSAL 2020]
     Teknologi di bawah ini belum disebutkan di proposal Authentic Guards 2020,
     namun tetap bisa digunakan untuk rancangan pengembangan kedepan.
     Teknologi ini akan diaktifkan ketika fitur-fitur berikut sudah tersedia:
     - RESTful API & GraphQL dengan OAuth 2.0
     - Mobile SDK native (iOS & Android) dengan biometric authentication
  */
  // const upcomingTechnologies = [...]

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
          <SectionEyebrow tone="light" icon={<Server className="w-4 h-4 text-[#8C6F3D]" />} label={t('stack.eyebrow')} />

          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1A1A1A] tracking-tight">
            {t('stack.titlePre')} <span className="text-transparent bg-clip-text bg-linear-to-r from-[#8C6F3D] to-[#C5A059]">{t('stack.titleHighlight')}</span>
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            {t('stack.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {technologies.map((tech, idx) => {
            const isLarge = tech.size === 'large'

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`group relative bg-white rounded-3xl border ${tech.accentBorder} hover:border-[#C5A059]/60 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden ${
                  isLarge ? 'md:col-span-2 p-8 md:p-10' : 'p-6 md:p-8'
                }`}
              >
                <div className={`absolute inset-0 bg-linear-to-br ${tech.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-start gap-4">
                      <div className={`w-14 h-14 ${tech.iconBg} ${tech.iconColor} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shrink-0`}>
                        {tech.icon}
                      </div>
                      <div>
                        {'subtitle' in tech && tech.subtitle && (
                          <span className="text-[10px] font-bold text-[#8C6F3D] uppercase tracking-widest mb-1 block">
                            {tech.subtitle}
                          </span>
                        )}
                        <h3 className={`${isLarge ? 'text-2xl' : 'text-xl'} font-bold text-[#1A1A1A] mb-2`}>
                          {tech.title}
                        </h3>
                      </div>
                    </div>

                    {isLarge && (
                      <div className="hidden md:flex items-center gap-1.5 bg-[#E8D09E]/20 text-[#8C6F3D] px-3 py-1.5 rounded-full text-xs font-bold">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>{t('stack.core')}</span>
                      </div>
                    )}
                  </div>

                  <p className={`text-gray-600 leading-relaxed mb-6 ${isLarge ? 'text-base' : 'text-sm'}`}>
                    {tech.desc}
                  </p>

                  <div className="space-y-2 mb-6">
                    {(tech.features || []).map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {'stats' in tech && tech.stats && isLarge && (
                    <div className="grid grid-cols-2 gap-4 p-4 bg-white/50 backdrop-blur-sm rounded-2xl border border-gray-100">
                      {tech.stats.map((stat, sIdx) => (
                        <div key={sIdx} className="text-center">
                          <p className="text-2xl font-extrabold text-[#1A1A1A] mb-1">{stat.value}</p>
                          <p className="text-xs text-gray-500 font-medium">{stat.label}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
