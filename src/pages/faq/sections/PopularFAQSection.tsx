import { AnimatePresence, motion } from 'motion/react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { ArrowRight, ChevronDown, Sparkles, TrendingUp } from 'lucide-react'
import type { FAQItem } from '@/pages/faq/types'

// ============================================================================
// POPULAR FAQ SECTION
// ============================================================================
export default function PopularFAQSection({
  faqs,
  openItems,
  toggleItem,
}: {
  faqs: FAQItem[]
  openItems: Set<string>
  toggleItem: (id: string) => void
  handleFeedback: (id: string, helpful: boolean) => void
}) {
  const { t } = useTranslation('faq')
  const popularFaqs = faqs.filter(f => f.popular).slice(0, 3)

  if (popularFaqs.length === 0) return null

  return (
    <section className="py-12 md:py-16 bg-linear-to-br from-[#1A1A1A] to-[#2a2a2a] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#8C6F3D]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10 space-y-3"
        >
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/10 px-4 py-2 rounded-full">
            <TrendingUp className="w-4 h-4 text-[#E8D09E]" />
            <span className="text-xs font-bold text-[#E8D09E] uppercase tracking-widest">{t('popular.eyebrow')}</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            {t('popular.titlePre')} <span className="text-transparent bg-clip-text bg-linear-to-r from-[#E8D09E] to-[#C5A059]">{t('popular.titleHighlight')}</span>
          </h2>
        </motion.div>

        <div className="space-y-4">
          {popularFaqs.map((faq, idx) => (
            <motion.div
              key={faq.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:border-[#E8D09E]/30 transition-all"
            >
              <button
                onClick={() => toggleItem(faq.id)}
                className="w-full flex items-start justify-between gap-4 p-6 text-left group"
              >
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-10 h-10 bg-[#E8D09E]/20 text-[#E8D09E] rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[10px] font-bold text-[#E8D09E] bg-[#E8D09E]/20 px-2 py-0.5 rounded uppercase tracking-wider">
                        {t('popular.itemBadge')}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white pr-4">
                      {faq.question}
                    </h3>
                  </div>
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${
                  openItems.has(faq.id)
                    ? 'bg-[#C5A059] text-white rotate-180'
                    : 'bg-white/10 text-[#E8D09E]'
                }`}>
                  <ChevronDown className="w-4 h-4" />
                </div>
              </button>

              <AnimatePresence>
                {openItems.has(faq.id) && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 pt-0">
                      <div className="pl-14 pt-4 border-t border-white/10">
                        <p className="text-sm text-gray-300 leading-relaxed mb-4">
                          {faq.answer}
                        </p>

                        {faq.relatedLinks && (
                          <div className="flex flex-wrap gap-2">
                            {faq.relatedLinks.map((link, lIdx) => (
                              <Link
                                key={lIdx}
                                to={link.href}
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E8D09E] hover:text-[#C5A059] bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg transition-all"
                              >
                                <span>{link.label}</span>
                                <ArrowRight className="w-3 h-3" />
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
