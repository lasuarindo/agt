import { useTranslation } from 'react-i18next'
import { ChevronDown } from 'lucide-react'
import type { FAQItem } from '@/pages/faq/types'
import { Section } from '@/shared/ui/Section'

/**
 * The three most-asked questions on the dark band. Same disclosure behaviour as
 * the full list; state is shared with it through the parent.
 */
export default function PopularFAQSection({
  faqs,
  openItems,
  toggleItem,
}: {
  faqs: FAQItem[]
  openItems: Set<string>
  toggleItem: (id: string) => void
}) {
  const { t } = useTranslation('faq')
  const popularFaqs = faqs.filter((faq) => faq.popular).slice(0, 3)

  if (popularFaqs.length === 0) return null

  return (
    <Section
      id="popular"
      eyebrow={t('popular.eyebrow')}
      title={`${t('popular.titlePre')} ${t('popular.titleHighlight')}`}
      tone="ink-soft"
    >
      <ul className="border-t border-sand/30">
        {popularFaqs.map((faq, index) => {
          const isOpen = openItems.has(faq.id)
          const panelId = `popular-panel-${faq.id}`
          const buttonId = `popular-button-${faq.id}`

          return (
            <li key={faq.id} className="border-b border-sand/30">
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(faq.id)}
                  className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left text-paper transition-colors duration-200 hover:text-sand"
                >
                  <span className="flex min-w-0 items-baseline gap-4">
                    <span className="text-xs tabular-nums text-sand">0{index + 1}</span>
                    <span className="text-lg tracking-tight md:text-xl">{faq.question}</span>
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-5 w-5 shrink-0 text-sand transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
              </h3>
              <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!isOpen}>
                <div className="max-w-[68ch] pb-6 md:pl-9">
                  <p className="text-sm leading-relaxed text-paper/70 md:text-base">{faq.answer}</p>
                  {faq.relatedLinks && faq.relatedLinks.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                      {faq.relatedLinks.map((link) => (
                        <li key={link.href}>
                          <a
                            href={link.href}
                            className="inline-flex min-h-11 items-center text-xs font-medium uppercase tracking-[0.12em] text-sand underline-offset-4 hover:underline"
                          >
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
