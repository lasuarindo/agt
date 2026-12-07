import type { CSSProperties } from 'react'
import { useTranslation } from 'react-i18next'

/**
 * Decorative security tape under the hero: existing facts, a serial `AG`
 * stamp per loop, masked at both edges so nothing looks cut off.
 */
export function FactTicker() {
  const { t } = useTranslation('home')

  const facts = [
    t('hero.since'),
    t('technologySection.titleHighlight'),
    t('technologySection.feat6Hl1Value'),
    t('hero.pioneerRegion'),
    t('heroVariants.simple.trust2'),
  ]

  const mask =
    'linear-gradient(to right, transparent, #000 5rem, #000 calc(100% - 5rem), transparent)'

  const group = () => (
    <ul className="flex shrink-0 items-center">
      <li className="flex items-center gap-5 px-5">
        <span className="inline-flex h-5 items-center border border-line px-1.5 text-[0.5625rem] font-medium tracking-[0.12em] text-gold-deep">
          AG
        </span>
        <span aria-hidden="true" className="h-1 w-1 rotate-45 bg-gold" />
      </li>
      {facts.map((fact, index) => (
        <li
          key={`${fact}-${index}`}
          className="flex items-center gap-5 px-5 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-gold-deep"
        >
          {fact}
          <span aria-hidden="true" className="h-1 w-1 rotate-45 bg-gold" />
        </li>
      ))}
    </ul>
  )

  return (
    <div aria-hidden="true" className="border-y border-line bg-cream text-ink">
      <div
        className="ag-marquee py-3"
        style={
          {
            '--marquee-duration': '60s',
            maskImage: mask,
            WebkitMaskImage: mask,
          } as CSSProperties
        }
      >
        <div className="ag-marquee-track">
          {group()}
          {group()}
        </div>
      </div>
    </div>
  )
}
