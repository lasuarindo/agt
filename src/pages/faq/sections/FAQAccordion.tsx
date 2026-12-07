import { useMemo } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { ArrowRight, ChevronDown, Clock, Search, ThumbsDown, ThumbsUp, TrendingUp } from 'lucide-react'
import type { FAQCategory, FAQItem } from '@/pages/faq/types'

// ============================================================================
// FAQ ACCORDION
// ============================================================================
export default function FAQAccordion({
  faqs,
  openItems,
  toggleItem,
  handleFeedback,
  categories
}: {
  faqs: FAQItem[]
  openItems: Set<string>
  toggleItem: (id: string) => void
  handleFeedback: (id: string, helpful: boolean) => void
  categories: FAQCategory[]
}) {
  const { t, i18n } = useTranslation('faq')
  const locale = i18n.language === 'id' ? 'id-ID' : 'en-US'

  // Group FAQs by category
  const groupedFaqs = useMemo(() => {
    const groups: Record<string, FAQItem[]> = {}
    faqs.forEach(faq => {
      if (!groups[faq.category]) {
        groups[faq.category] = []
      }
      groups[faq.category].push(faq)
    })
    return groups
  }, [faqs])

  if (faqs.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Search className="w-10 h-10 text-gray-400" />
        </div>
        <h3 className="text-xl font-bold text-[#1A1A1A] mb-2">{t('accordion.noResultsTitle')}</h3>
        <p className="text-gray-500 mb-6">
          {t('accordion.noResultsDesc')}
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#8C6F3D] transition-all"
        >
          <span>{t('accordion.contactCta')}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-10">
      {Object.entries(groupedFaqs).map(([categoryId, categoryFaqs]) => {
        const category = categories.find(c => c.id === categoryId)
        if (!category) return null

        return (
          <motion.div
            key={categoryId}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {/* Category Header */}
            <div className="flex items-center gap-3 mb-6">
              <div className={`w-12 h-12 ${category.bgColor} ${category.color} rounded-xl flex items-center justify-center`}>
                {category.icon}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[#1A1A1A]">{category.label}</h2>
                <p className="text-sm text-gray-500">{t('categoryCount', { n: categoryFaqs.length })}</p>
              </div>
            </div>

            {/* FAQ Items */}
            <div className="space-y-3">
              {categoryFaqs.map((faq) => (
                <div
                  key={faq.id}
                  className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:border-[#E8D09E]/40 hover:shadow-md transition-all"
                >
                  <button
                    onClick={() => toggleItem(faq.id)}
                    className="w-full flex items-start justify-between gap-4 p-5 text-left group"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        {faq.popular && (
                          <span className="text-[10px] font-bold text-[#C5A059] bg-[#E8D09E]/20 px-2 py-0.5 rounded uppercase tracking-wider flex items-center gap-1">
                            <TrendingUp className="w-3 h-3" />
                            {t('popular.itemBadge')}
                          </span>
                        )}
                        {faq.lastUpdated && (
                          <span className="text-[10px] text-gray-400 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {t('accordion.updatedPrefix')} {new Date(faq.lastUpdated).toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric' })}
                          </span>
                        )}
                      </div>
                      <h3 className="font-bold text-[#1A1A1A] text-base md:text-lg pr-4 group-hover:text-[#8C6F3D] transition-colors">
                        {faq.question}
                      </h3>
                    </div>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${
                      openItems.has(faq.id)
                        ? 'bg-[#C5A059] text-white rotate-180'
                        : 'bg-[#FAF8F5] text-[#8C6F3D]'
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
                        <div className="px-5 pb-5 pt-0">
                          <div className="pt-4 border-t border-gray-200">
                            <p className="text-sm text-gray-600 leading-relaxed mb-4">
                              {faq.answer}
                            </p>

                            {/* Related Links */}
                            {faq.relatedLinks && faq.relatedLinks.length > 0 && (
                              <div className="mb-4">
                                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                                  {t('accordion.relatedTitle')}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                  {faq.relatedLinks.map((link, lIdx) => (
                                    <Link
                                      key={lIdx}
                                      to={link.href}
                                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8C6F3D] hover:text-[#6b5530] bg-[#FAF8F5] hover:bg-[#E8D09E]/20 px-3 py-1.5 rounded-lg transition-all"
                                    >
                                      <span>{link.label}</span>
                                      <ArrowRight className="w-3 h-3" />
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* Feedback */}
                            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                              <p className="text-xs text-gray-500">{t('accordion.helpful')}</p>
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => handleFeedback(faq.id, true)}
                                  className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-emerald-600 bg-gray-50 hover:bg-emerald-50 px-3 py-1.5 rounded-lg transition-all"
                                >
                                  <ThumbsUp className="w-3.5 h-3.5" />
                                  <span>{t('accordion.yes')}</span>
                                </button>
                                <button
                                  onClick={() => handleFeedback(faq.id, false)}
                                  className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-red-600 bg-gray-50 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-all"
                                >
                                  <ThumbsDown className="w-3.5 h-3.5" />
                                  <span>{t('accordion.no')}</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}
