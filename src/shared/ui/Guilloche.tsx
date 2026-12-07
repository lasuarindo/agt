import { useId } from 'react'

/** Flat security-print guilloche: overlapping line waves, no gradient or fill. */
export function Guilloche({ className = '' }: { className?: string }) {
  const id = useId().replace(/:/g, '')
  const pattern = `guilloche-${id}`

  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 600 600" fill="none">
      <defs>
        <pattern id={pattern} width="120" height="60" patternUnits="userSpaceOnUse">
          <g stroke="currentColor" strokeWidth="0.6">
            <path d="M0 30 C 20 0 40 0 60 30 S 100 60 120 30" />
            <path d="M0 30 C 20 60 40 60 60 30 S 100 0 120 30" />
            <path d="M0 15 C 20 -15 40 -15 60 15 S 100 45 120 15" />
            <path d="M0 45 C 20 75 40 75 60 45 S 100 15 120 45" />
            <circle cx="60" cy="30" r="27" />
            <circle cx="60" cy="30" r="21" />
          </g>
        </pattern>
      </defs>
      <rect width="600" height="600" fill={`url(#${pattern})`} />
    </svg>
  )
}
