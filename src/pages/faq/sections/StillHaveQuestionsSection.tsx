import { motion } from 'motion/react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { ArrowRight, HeadphonesIcon } from 'lucide-react'

// ============================================================================
// STILL HAVE QUESTIONS SECTION
// ============================================================================
export default function StillHaveQuestionsSection() {
  const { t } = useTranslation('faq')

  return (
    <section className="py-16 md:py-24 bg-[#FAF8F5] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#8C6F3D]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 space-y-4"
        >
          <div className="inline-flex items-center gap-2 bg-white border border-[#E8D09E]/40 px-4 py-2 rounded-full">
            <HeadphonesIcon className="w-4 h-4 text-[#8C6F3D]" />
            <span className="text-xs font-bold text-[#8C6F3D] uppercase tracking-widest">
              {t('still.eyebrow')}
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1A1A1A] tracking-tight">
            {t('still.titlePre')}{' '}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-[#8C6F3D] to-[#C5A059]">
              {t('still.titleHighlight')}
            </span>
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed max-w-2xl mx-auto">
            {t('still.subtitle')}
          </p>
        </motion.div>

        {/* Primary CTA - Big Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center"
        >
          <Link
            to="/contact"
            className="group inline-flex items-center gap-3 bg-linear-to-r from-[#8C6F3D] to-[#C5A059] text-white px-8 py-4 rounded-2xl font-bold text-base hover:shadow-xl hover:shadow-[#C5A059]/30 hover:-translate-y-0.5 transition-all duration-300"
          >
            <span>{t('still.cta')}</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <p className="text-sm text-gray-500 mt-4">
            {t('still.notePre')} <span className="font-bold text-[#8C6F3D]">{t('still.noteHighlight')}</span> {t('still.noteSuffix')}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
