import { Search, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { PageHero } from '@/shared/ui/PageHero'

/**
 * FAQ hero: one statement, then the one control that does the work, a search
 * field. Counts are real (data length), not typed into the copy.
 */
export default function HeroFAQSection({ searchQuery, setSearchQuery, faqCount, categoryCount }: {
  searchQuery: string
  setSearchQuery: (query: string) => void
  faqCount: number
  categoryCount: number
}) {
  const { t } = useTranslation('faq')
  const facts = [
    t('hero.statQuestions', { n: faqCount }),
    t('hero.statCategories', { n: categoryCount }),
    t('hero.statUpdate'),
  ]

  return (
    <PageHero
      id="faq-hero"
      eyebrow={t('hero.eyebrow')}
      title={
        <>
          {t('hero.titleLine1')}{' '}
          <span className="text-gold-deep">{t('hero.titleHighlight')}</span>
        </>
      }
      lead={t('hero.desc')}
    >
      <div className="mt-10 max-w-2xl">
        <label htmlFor="faq-search" className="sr-only">
          {t('hero.searchPlaceholder')}
        </label>
        <div className="relative">
          <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gold-deep" />
          <input
            id="faq-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('hero.searchPlaceholder')}
            className="min-h-12 w-full rounded-[var(--radius-card)] border border-line bg-paper py-3 pl-12 pr-12 text-sm text-ink placeholder:text-muted focus:border-gold-deep md:text-base"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label={t('searchResults.reset')}
              className="absolute right-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center text-muted transition-colors hover:text-ink"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <ul className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-4 text-xs font-medium uppercase tracking-[0.16em] text-gold-deep">
        {facts.map((fact) => (
          <li key={fact} className="inline-flex items-center gap-3">
            <span aria-hidden="true" className="h-1 w-1 bg-gold" />
            {fact}
          </li>
        ))}
      </ul>
    </PageHero>
  )
}
