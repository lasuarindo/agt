import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ChevronDown } from 'lucide-react'
import { Section } from '@/shared/ui/Section'
import type { ServiceData } from '@/pages/services/pages/hologram/types'

/** Hologram FAQ: native disclosure pattern, first item open. */
export default function FAQDetailSection({ data }: { data: ServiceData }) {
  const { t } = useTranslation('hologram')
  const { faq } = data
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <Section id="faq" eyebrow="FAQ" title={faq.title} tone="cream">
      <ul className="border-t border-line">
        {(faq.items as { q: string; a: string }[]).map((item, index) => {
          const isOpen = openIndex === index
          const panelId = `hologram-faq-panel-${index}`
          const buttonId = `hologram-faq-button-${index}`

          return (
            <li key={item.q} className="border-b border-line">
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex min-h-12 w-full items-center justify-between gap-4 py-4 text-left transition-colors duration-200 hover:text-gold-deep"
                >
                  <span className="text-base tracking-tight md:text-lg">{item.q}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-5 w-5 shrink-0 text-gold-deep transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
              </h3>
              <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!isOpen}>
                <p className="max-w-[68ch] pb-5 text-sm leading-relaxed text-muted md:text-base">{item.a}</p>
              </div>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
