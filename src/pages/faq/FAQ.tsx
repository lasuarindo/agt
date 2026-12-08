import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { X } from 'lucide-react'
import { buildCategories } from '@/pages/faq/data'
import type { FAQItem } from '@/pages/faq/types'
import HeroFAQSection from '@/pages/faq/sections/HeroFAQSection'
import CategoryFilter from '@/pages/faq/sections/CategoryFilter'
import PopularFAQSection from '@/pages/faq/sections/PopularFAQSection'
import FAQAccordion from '@/pages/faq/sections/FAQAccordion'
import StillHaveQuestionsSection from '@/pages/faq/sections/StillHaveQuestionsSection'
import RelatedResourcesSection from '@/pages/faq/sections/RelatedResourcesSection'

// ============================================================================
// MAIN PAGE
// ============================================================================
export default function FAQPage() {
  const { t } = useTranslation('faq')
  const faqData = t('faqData', { returnObjects: true }) as FAQItem[]
  const categories = useMemo(() => buildCategories(faqData, t), [faqData, t])

  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [openItems, setOpenItems] = useState<Set<string>>(new Set())

  const filteredFaqs = useMemo(() => {
    let filtered = faqData
    if (activeCategory !== 'all') {
      filtered = filtered.filter((faq) => faq.category === activeCategory)
    }
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (faq) => faq.question.toLowerCase().includes(query) || faq.answer.toLowerCase().includes(query),
      )
    }
    return filtered
  }, [faqData, searchQuery, activeCategory])

  const toggleItem = (id: string) => {
    setOpenItems((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const isFiltering = Boolean(searchQuery.trim()) || activeCategory !== 'all'
  const activeLabel = categories.find((category) => category.id === activeCategory)?.label

  return (
    <>
      <HeroFAQSection
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        faqCount={faqData.length}
        categoryCount={categories.length - 1}
      />

      <CategoryFilter
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        categories={categories}
      />

      {!isFiltering && (
        <PopularFAQSection faqs={faqData} openItems={openItems} toggleItem={toggleItem} />
      )}

      <section id="faq-list" aria-label={activeLabel} className="bg-paper py-20 md:py-24">
        <div className="wrap">
          {isFiltering && (
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
              <div>
                <h2 className="text-2xl font-normal tracking-tight md:text-3xl">
                  {searchQuery.trim() ? t('searchResults.title') : activeLabel}
                </h2>
                <p className="mt-1 text-sm text-muted">
                  {t('searchResults.count', { n: filteredFaqs.length })}
                  {searchQuery.trim() && (
                    <span className="text-gold-deep">
                      {' '}
                      {t('searchResults.forQuery', { query: searchQuery })}
                    </span>
                  )}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('')
                  setActiveCategory('all')
                }}
                className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-gold-deep hover:text-ink"
              >
                {t('searchResults.reset')}
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>
          )}

          <FAQAccordion
            faqs={filteredFaqs}
            openItems={openItems}
            toggleItem={toggleItem}
            categories={categories}
          />
        </div>
      </section>

      <StillHaveQuestionsSection />
      <RelatedResourcesSection />
    </>
  )
}
