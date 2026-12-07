import { Link } from 'react-router'
import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { Sparkles, Tag, CheckCircle2, Compass, Clock, Package } from 'lucide-react'
import SectionEyebrow from '@/pages/technology/components/SectionEyebrow'
import type { MarkingOption } from '@/pages/technology/types'

// ============================================================================
// MARKING DEVELOPMENT SECTION
// ============================================================================
export default function MarkingDevelopmentSection() {
  const { t } = useTranslation('technology')
  const markingOptions: MarkingOption[] = [
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: t('marking.options.0.title'),
      desc: t('marking.options.0.desc'),
      status: 'active',
      gradient: 'from-[#8C6F3D]/10 to-[#C5A059]/5',
      iconBg: 'bg-[#E8D09E]/40',
      iconColor: 'text-[#8C6F3D]',
      accentBorder: 'border-[#E8D09E]/40'
    },
    {
      icon: <Tag className="w-6 h-6" />,
      title: t('marking.options.1.title'),
      desc: t('marking.options.1.desc'),
      status: 'active',
      gradient: 'from-[#C5A059]/15 to-[#E8D09E]/5',
      iconBg: 'bg-[#C5A059]/20',
      iconColor: 'text-[#6b5530]',
      accentBorder: 'border-[#C5A059]/30'
    }
  ]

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
          <SectionEyebrow tone="light" icon={<Package className="w-4 h-4 text-[#8C6F3D]" />} label={t('marking.eyebrow')} />
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1A1A1A] tracking-tight">
            {t('marking.titlePre')} <span className="text-transparent bg-clip-text bg-linear-to-r from-[#8C6F3D] to-[#C5A059]">{t('marking.titleHighlight')}</span> {t('marking.titlePost')}
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            {t('marking.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {markingOptions.map((option, idx) => {
            const isComingSoon = option.status === 'coming-soon'

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`group relative rounded-3xl overflow-hidden p-8 transition-all duration-300 ${
                  isComingSoon
                    ? 'bg-white border border-dashed border-gray-300 opacity-80 hover:opacity-100 hover:border-[#E8D09E]/60'
                    : `bg-white border ${option.accentBorder} hover:border-[#C5A059]/60 shadow-sm hover:shadow-xl`
                }`}
              >
                {isComingSoon && (
                  <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-gray-100 text-gray-500 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                    <Compass className="w-3 h-3" />
                    <span>{t('marking.comingSoon')}</span>
                  </div>
                )}

                {!isComingSoon && (
                  <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-[#E8D09E]/20 text-[#8C6F3D] px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{t('marking.available')}</span>
                  </div>
                )}

                <div className={`absolute inset-0 bg-linear-to-br ${isComingSoon ? 'from-gray-100 to-gray-50' : option.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className="relative z-10">
                  <div className={`w-14 h-14 ${isComingSoon ? 'bg-gray-100 text-gray-500' : `${option.iconBg} ${option.iconColor}`} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                    {option.icon}
                  </div>
                  <h3 className={`text-xl font-bold mb-3 ${isComingSoon ? 'text-gray-500' : 'text-[#1A1A1A]'}`}>
                    {option.title}
                  </h3>
                  <p className={`leading-relaxed ${isComingSoon ? 'text-sm text-gray-400 italic' : 'text-gray-600'}`}>
                    {option.desc}
                  </p>

                  {isComingSoon && 'note' in option && option.note && (
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <p className="text-xs text-gray-400 italic flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5" />
                        {option.note}
                      </p>
                    </div>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-8 text-center"
        >
          <p className="text-sm text-gray-500 italic">
            * {t('marking.notePrefix')}{' '}
            <Link to="/contact" className="text-[#8C6F3D] font-semibold hover:text-[#C5A059] transition-colors">
              {t('marking.noteContact')}
            </Link>{' '}
            {t('marking.noteSuffix')}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
