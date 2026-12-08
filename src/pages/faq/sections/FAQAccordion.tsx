import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { ArrowRight, ChevronDown, Clock, Search, ThumbsDown, ThumbsUp, TrendingUp } from 'lucide-react'
import type { FAQCategory, FAQItem } from '@/pages/faq/types'

/**
 * All FAQ items grouped by category. Each group is a section with its own h2;
 * items use the native disclosure pattern and a local, honest feedback state
 * (the vote is acknowledged on screen, nothing is sent anywhere).
 */
export default function FAQAccordion({
  faqs,
  openItems,
  toggleItem,
  categories,
}: {
  faqs: FAQItem[]
  openItems: Set<string>
  toggleItem: (id: string) => void
  categories: FAQCategory[]
}) {
  const { t, i18n } = useTranslation('faq')
  const [feedback, setFeedback] = useState<Record<string, 'yes' | 'no'>>({})
  const locale = i18n.language === 'id' ? 'id-ID' : 'en-US'

  const groupedFaqs = useMemo(() => {
    const groups: Record<string, FAQItem[]> = {}
    faqs.forEach((faq) => {
      if (!groups[faq.category]) groups[faq.category] = []
      groups[faq.category].push(faq)
    })
    return groups
  }, [faqs])

  if (faqs.length === 0) {
    return (
      <div className="border-t border-line py-16 text-center">
        <Search aria-hidden="true" className="mx-auto h-8 w-8 text-gold-deep" />
        <h2 className="mt-4 text-2xl font-normal tracking-tight">{t('accordion.noResultsTitle')}</h2>
        <p className="mx-auto mt-2 max-w-[46ch] text-sm leading-relaxed text-muted">
          {t('accordion.noResultsDesc')}
        </p>
        <Link
          to="/contact"
          className="u-step mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-card)] bg-ink px-6 py-3 text-sm font-medium text-paper hover:bg-gold-deep"
        >
          {t('accordion.contactCta')}
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-14">
      {Object.entries(groupedFaqs).map(([categoryId, categoryFaqs]) => {
        const category = categories.find((c) => c.id === categoryId)
        if (!category) return null
        const headingId = `faq-category-${categoryId}`

        return (
          <section key={categoryId} aria-labelledby={headingId}>
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2 border-b border-line pb-4">
              <span className="text-gold-deep">{category.icon}</span>
              <h2 id={headingId} className="text-2xl font-normal tracking-tight md:text-3xl">
                {category.label}
              </h2>
              <span className="ml-auto text-xs tabular-nums uppercase tracking-[0.14em] text-muted">
                {t('categoryCount', { n: categoryFaqs.length })}
              </span>
            </div>

            <ul>
              {categoryFaqs.map((faq) => {
                const isOpen = openItems.has(faq.id)
                const panelId = `faq-panel-${faq.id}`
                const buttonId = `faq-button-${faq.id}`
                const vote = feedback[faq.id]

                return (
                  <li key={faq.id} className="border-b border-line">
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(faq.id)}
                        className="group flex min-h-14 w-full items-start justify-between gap-4 py-4 text-left transition-colors duration-200 hover:text-gold-deep"
                      >
                        <span className="min-w-0">
                          <span className="mb-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                            {faq.popular && (
                              <span className="inline-flex items-center gap-1 text-[0.625rem] font-medium uppercase tracking-[0.14em] text-gold-deep">
                                <TrendingUp aria-hidden="true" className="h-3 w-3" />
                                {t('popular.itemBadge')}
                              </span>
                            )}
                            {faq.lastUpdated && (
                              <span className="inline-flex items-center gap-1 text-[0.625rem] uppercase tracking-[0.12em] text-muted">
                                <Clock aria-hidden="true" className="h-3 w-3" />
                                {t('accordion.updatedPrefix')}{' '}
                                {new Date(faq.lastUpdated).toLocaleDateString(locale, {
                                  day: 'numeric',
                                  month: 'short',
                                  year: 'numeric',
                                })}
                              </span>
                            )}
                          </span>
                          <span className="block text-base tracking-tight md:text-lg">{faq.question}</span>
                        </span>
                        <ChevronDown
                          aria-hidden="true"
                          className={`mt-1 h-5 w-5 shrink-0 text-gold-deep transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                        />
                      </button>
                    </h3>

                    <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!isOpen}>
                      <div className="max-w-[68ch] pb-6">
                        <p className="text-sm leading-relaxed text-muted md:text-base">{faq.answer}</p>

                        {faq.relatedLinks && faq.relatedLinks.length > 0 && (
                          <div className="mt-4">
                            <p className="text-[0.625rem] font-medium uppercase tracking-[0.16em] text-muted">
                              {t('accordion.relatedTitle')}
                            </p>
                            <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
                              {faq.relatedLinks.map((link) => (
                                <li key={link.href}>
                                  <Link
                                    to={link.href}
                                    className="inline-flex min-h-11 items-center gap-1.5 text-xs font-medium text-gold-deep underline-offset-4 hover:underline"
                                  >
                                    {link.label}
                                    <ArrowRight aria-hidden="true" className="h-3 w-3" />
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-line pt-4">
                          <p className="text-xs text-muted">{t('accordion.helpful')}</p>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              aria-pressed={vote === 'yes'}
                              onClick={() => setFeedback((prev) => ({ ...prev, [faq.id]: 'yes' }))}
                              className={`inline-flex min-h-11 items-center gap-1.5 border px-3 py-1.5 text-xs transition-colors ${
                                vote === 'yes'
                                  ? 'border-gold-deep bg-cream text-gold-deep'
                                  : 'border-line text-muted hover:border-gold hover:text-ink'
                              }`}
                            >
                              <ThumbsUp aria-hidden="true" className="h-3.5 w-3.5" />
                              {t('accordion.yes')}
                            </button>
                            <button
                              type="button"
                              aria-pressed={vote === 'no'}
                              onClick={() => setFeedback((prev) => ({ ...prev, [faq.id]: 'no' }))}
                              className={`inline-flex min-h-11 items-center gap-1.5 border px-3 py-1.5 text-xs transition-colors ${
                                vote === 'no'
                                  ? 'border-gold-deep bg-cream text-gold-deep'
                                  : 'border-line text-muted hover:border-gold hover:text-ink'
                              }`}
                            >
                              <ThumbsDown aria-hidden="true" className="h-3.5 w-3.5" />
                              {t('accordion.no')}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
