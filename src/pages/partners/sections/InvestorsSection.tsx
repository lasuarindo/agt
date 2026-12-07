import { motion } from 'motion/react'
import { Link } from 'react-router'
import { TrendingUp, Award, ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'

// ============================================================================
// INVESTORS SECTION
// ============================================================================
export default function InvestorsSection() {
  const { t } = useTranslation('partners')
  const investorSlots = [1, 2, 3, 4, 5, 6]

  return (
    <section className="py-16 md:py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-linear-to-b from-[#E8D09E]/8 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 space-y-3"
        >
          <div className="inline-flex items-center gap-2 bg-[#FAF8F5] border border-[#E8D09E]/40 px-4 py-2 rounded-full">
            <TrendingUp className="w-4 h-4 text-[#8C6F3D]" />
            <span className="text-xs font-bold text-[#8C6F3D] uppercase tracking-widest">{t('investors.badge')}</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1A1A1A] tracking-tight">
            {t('investors.titlePre')} <span className="text-transparent bg-clip-text bg-linear-to-r from-[#8C6F3D] to-[#C5A059]">{t('investors.titleHighlight')}</span>
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed max-w-2xl mx-auto">
            {t('investors.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {investorSlots.map((slot, idx) => (
            <motion.div
              key={slot}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group relative aspect-square bg-[#FAF8F5] rounded-2xl border-2 border-dashed border-[#E8D09E]/40 hover:border-[#C5A059]/60 flex flex-col items-center justify-center p-4 transition-all duration-300 hover:shadow-md hover:bg-white"
            >
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-3 group-hover:bg-[#E8D09E]/20 transition-colors shadow-sm">
                <TrendingUp className="w-6 h-6 text-[#E8D09E] group-hover:text-[#C5A059] transition-colors" />
              </div>
              
              <p className="text-xs font-semibold text-gray-400 text-center group-hover:text-[#8C6F3D] transition-colors">
                {t('investors.comingSoon')}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-10 text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-[#FAF8F5] rounded-2xl p-5 border border-[#E8D09E]/30 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#E8D09E]/20 rounded-xl flex items-center justify-center">
                <Award className="w-5 h-5 text-[#8C6F3D]" />
              </div>
              <div className="text-left">
                <p className="text-sm font-bold text-[#1A1A1A]">{t('investors.ctaTitle')}</p>
                <p className="text-xs text-gray-500">{t('investors.ctaDesc')}</p>
              </div>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-[#8C6F3D] transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
            >
              <span>{t('investors.ctaButton')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}