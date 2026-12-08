import { useId } from 'react'
import { useTranslation } from 'react-i18next'

/** Serial seal: ring text from existing copy, slow rotation, still with reduced motion. */
export function Seal({ className = '' }: { className?: string }) {
  const { t } = useTranslation('home')
  const id = useId().replace(/:/g, '')
  const ring = `seal-ring-${id}`
  const ringText = `${t('hero.since')} · ${t('hero.pioneerRegion')} · `

  return (
    <svg aria-hidden="true" viewBox="0 0 120 120" className={className} fill="none">
      <defs>
        <path id={ring} d="M60,60 m-42,0 a42,42 0 1,1 84,0 a42,42 0 1,1 -84,0" />
      </defs>
      <circle cx="60" cy="60" r="58" stroke="currentColor" strokeWidth="0.6" opacity="0.6" />
      <circle cx="60" cy="60" r="34" stroke="currentColor" strokeWidth="0.6" opacity="0.6" />
      <g className="ag-seal-ring">
        <text fill="currentColor" fontSize="6.8" fontWeight="500" letterSpacing="1.2">
          <textPath href={`#${ring}`}>
            {ringText}
            {ringText}
          </textPath>
        </text>
      </g>
      <text x="60" y="57" textAnchor="middle" fill="currentColor" fontSize="16" fontWeight="500" letterSpacing="1">
        AG
      </text>
      <text x="60" y="70" textAnchor="middle" fill="currentColor" fontSize="6" letterSpacing="1.4">
        2017
      </text>
    </svg>
  )
}
