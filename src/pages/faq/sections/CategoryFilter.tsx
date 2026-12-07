import { useEffect } from 'react'
import { useSearchParams } from 'react-router'
import type { FAQCategory } from '@/pages/faq/types'

// ============================================================================
// CATEGORY FILTER
// ============================================================================
export default function CategoryFilter({
  activeCategory,
  setActiveCategory,
  categories
}: {
  activeCategory: string
  setActiveCategory: (category: string) => void
  categories: FAQCategory[]
}) {
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    const category = searchParams.get('category') ?? null;
    if (category && categories.find(v => v.id === category)) {
      setActiveCategory(category);
    }

    else if (!category || category === 'all') {
      setActiveCategory('all');
    }
  }, [searchParams]);

  const handleCategoryClick = (categoryId: string) => {
    const newParams = new URLSearchParams(searchParams);

    if (categoryId === 'all') {
      newParams.delete('category');
    } else {
      newParams.set('category', categoryId);
    }

    setSearchParams(newParams, {
      replace: true,
      preventScrollReset: true
    });
  }

  return (
    <section className="sticky top-20 z-40 bg-white/95 backdrop-blur-md border-b border-[#E8D09E]/30 py-4">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => handleCategoryClick(category.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-[#1A1A1A] text-white shadow-md'
                  : 'bg-[#FAF8F5] text-gray-600 hover:bg-[#E8D09E]/20 hover:text-[#8C6F3D]'
              }`}
            >
              <span className={activeCategory === category.id ? 'text-[#E8D09E]' : category.color}>
                {category.icon}
              </span>
              <span>{category.label}</span>
              <span className={`text-xs px-1.5 py-0.5 rounded-md ${
                activeCategory === category.id
                  ? 'bg-white/20 text-white'
                  : 'bg-white text-gray-500'
              }`}>
                {category.count}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
