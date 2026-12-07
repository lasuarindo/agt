import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'

export interface LogoMark {
  id: string
  name: string
  logo?: string
  meta: string
}

interface LogoWallProps {
  marks: LogoMark[]
  comingSoon: string
  cta: { label: string; hint: string; to: string }
}

function LogoCell({ mark }: { mark: LogoMark }) {
  const [failed, setFailed] = useState(false)

  return (
    <li className="group flex min-h-28 flex-col items-center justify-center gap-3 bg-paper px-5 py-6 text-center">
      <span className="flex h-10 w-full items-center justify-center">
        {mark.logo && !failed ? (
          <img
            src={mark.logo}
            alt={mark.name}
            decoding="async"
            onError={() => setFailed(true)}
            className="max-h-10 max-w-[8rem] object-contain opacity-60 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
          />
        ) : (
          <span
            aria-hidden="true"
            className="flex h-10 w-10 items-center justify-center border border-gold/40 text-sm font-medium text-gold-deep"
          >
            {mark.name.charAt(0)}
          </span>
        )}
      </span>
      <span className="text-[0.625rem] font-medium uppercase tracking-[0.16em] text-muted">{mark.meta}</span>
    </li>
  )
}

/**
 * Hairline wall of real marks, padded to 4 or 8 cells. Empty cells read
 * "coming soon"; the last cell is always a contact CTA.
 */
export function LogoWall({ marks, comingSoon, cta }: LogoWallProps) {
  const total = marks.length + 1 <= 4 ? 4 : 8
  const visible = marks.slice(0, total - 1)
  const placeholders = Math.max(0, total - 1 - visible.length)

  return (
    <ul className="grid grid-cols-2 gap-px bg-line sm:grid-cols-3 md:grid-cols-4">
      {visible.map((mark) => (
        <LogoCell key={mark.id} mark={mark} />
      ))}

      {Array.from({ length: placeholders }, (_, index) => (
        <li
          key={`coming-${index}`}
          className="flex min-h-28 flex-col items-center justify-center gap-3 bg-paper px-5 py-6 text-center"
        >
          <span
            aria-hidden="true"
            className="flex h-10 w-10 items-center justify-center border border-dashed border-line text-gold-deep/60"
          >
            ·
          </span>
          <span className="text-[0.625rem] font-medium uppercase tracking-[0.16em] text-muted">{comingSoon}</span>
        </li>
      ))}

      <li className="bg-paper">
        <Link
          to={cta.to}
          className="group flex min-h-28 flex-col items-center justify-center gap-3 px-5 py-6 text-center transition-colors duration-300 hover:bg-cream"
        >
          <span
            aria-hidden="true"
            className="flex h-10 w-10 items-center justify-center border border-gold/40 text-gold-deep transition-colors duration-300 group-hover:border-gold group-hover:bg-paper"
          >
            <ArrowUpRight className="h-4 w-4" />
          </span>
          <span className="text-[0.625rem] font-medium uppercase tracking-[0.16em] text-gold-deep">
            {cta.label}
          </span>
          <span className="text-[0.625rem] uppercase tracking-[0.14em] text-muted">{cta.hint}</span>
        </Link>
      </li>
    </ul>
  )
}
