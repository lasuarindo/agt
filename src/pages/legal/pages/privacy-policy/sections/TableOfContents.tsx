import { useTranslation } from 'react-i18next'
import { getPrivacyData } from '@/pages/legal/pages/privacy-policy/data'
import iconMap from '@/pages/legal/pages/privacy-policy/components/IconMap'

/**
 * Sticky in-page contents on the left rail. Plain anchors, 44px rows, no active
 * tracking script: the browser's own fragment navigation is enough.
 */
export default function TableOfContents() {
  const { t } = useTranslation('privacy')
  const { tableOfContents } = getPrivacyData(t)
  const ui = t('ui', { returnObjects: true }) as Record<string, string>

  return (
    <aside className="order-2 lg:order-1 lg:col-span-3">
      <nav aria-label={ui.tocTitle} className="lg:sticky lg:top-20">
        <h2 className="border-b border-line pb-3 text-xs font-medium uppercase tracking-[0.16em] text-gold-deep">
          {ui.tocTitle}
        </h2>
        <ul className="mt-1">
          {tableOfContents.map((section: { id: string; label: string; icon: string }) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className="flex min-h-11 items-center gap-2.5 border-b border-line/60 py-2 text-sm text-muted transition-colors duration-200 hover:text-gold-deep"
              >
                <span className="shrink-0 text-gold-deep/70">{iconMap[section.icon]}</span>
                <span className="flex-1">{section.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}
