import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ChevronDown } from 'lucide-react'
import { Section } from '@/shared/ui/Section'

/** Technical FAQ: native disclosure pattern, one panel open at a time. */
export default function FAQSection() {
  const { t } = useTranslation('technology')
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const faqs = t('faq.items', { returnObjects: true }) as { q: string; a: string }[]

  return (
    <Section
      id="faq"
      eyebrow={t('faq.eyebrow')}
      title={`${t('faq.titlePre')} ${t('faq.titleHighlight')}`}
      lead={t('faq.subtitle')}
      tone="paper"
    >
      <ul className="border-t border-line">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index
          const panelId = `technology-faq-panel-${index}`
          const buttonId = `technology-faq-button-${index}`

          return (
            <li key={faq.q} className="border-b border-line">
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex min-h-12 w-full items-center justify-between gap-4 py-4 text-left transition-colors duration-200 hover:text-gold-deep"
                >
                  <span className="text-base tracking-tight md:text-lg">{faq.q}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-5 w-5 shrink-0 text-gold-deep transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
              </h3>
              <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!isOpen}>
                <p className="max-w-[68ch] pb-5 text-sm leading-relaxed text-muted md:text-base">{faq.a}</p>
              </div>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
