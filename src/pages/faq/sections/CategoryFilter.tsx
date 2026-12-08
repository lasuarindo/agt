import { useEffect } from 'react'
import { useSearchParams } from 'react-router'
import type { FAQCategory } from '@/pages/faq/types'

/**
 * Category filter as a wrapped row of toggle buttons. Keeps the `?category=`
 * deep link in sync. No sticky bar, no blur, no horizontal scroll: every
 * category stays visible and reachable.
 */
export default function CategoryFilter({
  activeCategory,
  setActiveCategory,
  categories,
}: {
  activeCategory: string
  setActiveCategory: (category: string) => void
  categories: FAQCategory[]
}) {
  const [searchParams, setSearchParams] = useSearchParams()

  useEffect(() => {
    const category = searchParams.get('category') ?? null
    if (category && categories.find((c) => c.id === category)) {
      setActiveCategory(category)
    } else if (!category || category === 'all') {
      setActiveCategory('all')
    }
  }, [searchParams, categories, setActiveCategory])

  const handleCategoryClick = (categoryId: string) => {
    const newParams = new URLSearchParams(searchParams)
    if (categoryId === 'all') {
      newParams.delete('category')
    } else {
      newParams.set('category', categoryId)
    }
    setSearchParams(newParams, { replace: true, preventScrollReset: true })
  }

  return (
    <section aria-label={categories[0]?.label} className="border-b border-line bg-paper">
      <div className="wrap flex flex-wrap items-center gap-2 py-4">
        {categories.map((category) => {
          const active = activeCategory === category.id
          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={active}
              onClick={() => handleCategoryClick(category.id)}
              className={`inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-card)] border px-4 py-2 text-sm transition-colors duration-200 ${
                active
                  ? 'border-ink bg-ink text-paper'
                  : 'border-line bg-paper text-muted hover:border-gold hover:text-ink'
              }`}
            >
              <span className={active ? 'text-sand' : 'text-gold-deep'}>{category.icon}</span>
              <span>{category.label}</span>
              <span className={`text-xs tabular-nums ${active ? 'text-paper/60' : 'text-muted'}`}>
                {category.count}
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
