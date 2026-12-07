import { useMemo, useState } from 'react'
import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { AlertCircle } from 'lucide-react'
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

  // Filter FAQs based on search and category
  const filteredFaqs = useMemo(() => {
    let filtered = faqData

    // Filter by category
    if (activeCategory !== 'all') {
      filtered = filtered.filter(faq => faq.category === activeCategory)
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(faq =>
        faq.question.toLowerCase().includes(query) ||
        faq.answer.toLowerCase().includes(query)
      )
    }

    return filtered
  }, [faqData, searchQuery, activeCategory])

  const toggleItem = (id: string) => {
    setOpenItems(prev => {
      const newSet = new Set(prev)
      if (newSet.has(id)) {
        newSet.delete(id)
      } else {
        newSet.add(id)
      }
      return newSet
    })
  }

  const handleFeedback = (id: string, helpful: boolean) => {
    // In production, send this to your analytics/feedback system
    console.log(`FAQ ${id} feedback: ${helpful ? 'helpful' : 'not helpful'}`)
  }

  return (
    <>
      <style>{`
        @import url('https://cdn.jsdelivr.net/npm/@fontsource/inter@5.0.16/index.css');
        body { font-family: 'Inter', sans-serif; background-color: #FAFAFA; }
        html { scroll-behavior: smooth; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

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

      {/* Show popular FAQs only when no search and category is 'all' */}
      {!searchQuery && activeCategory === 'all' && (
        <PopularFAQSection
          faqs={faqData}
          openItems={openItems}
          toggleItem={toggleItem}
          handleFeedback={handleFeedback}
        />
      )}

      {/* Main FAQ Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 md:px-8">
          {/* Search Results Header */}
          {(searchQuery || activeCategory !== 'all') && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-[#1A1A1A] mb-1">
                    {searchQuery ? t('searchResults.title') : categories.find(c => c.id === activeCategory)?.label}
                  </h2>
                  <p className="text-sm text-gray-500">
                    {t('searchResults.count', { n: filteredFaqs.length })}
                    {searchQuery && <span className="font-semibold text-[#8C6F3D]"> {t('searchResults.forQuery', { query: searchQuery })}</span>}
                  </p>
                </div>
                {(searchQuery || activeCategory !== 'all') && (
                  <button
                    onClick={() => {
                      setSearchQuery('')
                      setActiveCategory('all')
                    }}
                    className="text-sm font-semibold text-[#8C6F3D] hover:text-[#6b5530] flex items-center gap-1"
                  >
                    <span>{t('searchResults.reset')}</span>
                    <AlertCircle className="w-4 h-4" />
                  </button>
                )}
              </div>
            </motion.div>
          )}

          <FAQAccordion
            faqs={filteredFaqs}
            openItems={openItems}
            toggleItem={toggleItem}
            handleFeedback={handleFeedback}
            categories={categories}
          />
        </div>
      </section>

      <StillHaveQuestionsSection />
      <RelatedResourcesSection />
    </>
  )
}
