import { useReducedMotion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import Marquee from '@/vendor/react-fast-marquee'

/**
 * Decorative security tape under the hero: existing facts, a serial `AG`
 * stamp per loop, masked at both edges. Runs on `react-fast-marquee`.
 */
export function FactTicker() {
  const { t } = useTranslation('home')
  const reduceMotion = useReducedMotion()

  const facts = [
    t('hero.since'),
    t('technologySection.titleHighlight'),
    t('technologySection.feat6Hl1Value'),
    t('hero.pioneerRegion'),
    t('heroVariants.simple.trust2'),
  ]

  const mask =
    'linear-gradient(to right, transparent, #000 5rem, #000 calc(100% - 5rem), transparent)'

  const group = (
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
      {reduceMotion ? (
        <div className="overflow-hidden py-3">{group}</div>
      ) : (
        <div style={{ maskImage: mask, WebkitMaskImage: mask }}>
          <Marquee speed={20} pauseOnHover gradient={false} className="py-3">
            {group}
          </Marquee>
        </div>
      )}
    </div>
  )
}
