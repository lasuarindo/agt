import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface ScrollRailProps {
  /** Rail items; each child is rendered inside a list and must carry `snap-start`. */
  children: ReactNode
  /** Accessible name for the scrollable list. */
  ariaLabel: string
  /** `aria-label` for the previous control. */
  prevLabel: string
  /** `aria-label` for the next control. */
  nextLabel: string
  className?: string
}

/** Responsive rail contract (ADR 0008); scoped to `.scrollrail`. */
const RAIL_CSS = `
.scrollrail { scrollbar-width: thin; }
@media (max-width: 768px) {
  .scrollrail {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    overflow: visible;
    scroll-snap-type: none;
  }
  .scrollrail__controls { display: none; }
}
@media (max-width: 390px) {
  .scrollrail { grid-template-columns: 1fr; }
}
`

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

/**
 * Tier B manual scroll rail (ADR 0008). Native `overflow-x-auto` with
 * `scroll-snap-type: x proximity`; controls only move scroll position, never
 * set an active item and never hide siblings. No auto-advance, timer, loop or
 * infinite scroll. Controls are 44px, keyboard reachable, keep focus after
 * click and are hidden when there is nothing to scroll. Smooth scrolling only
 * when `prefers-reduced-motion` is not set. At <=768px the rail becomes a
 * two-column grid with visible overflow; at <=390px it stacks. Single
 * implementation; do not hand-roll a rail per page.
 */
export function ScrollRail({ children, ariaLabel, prevLabel, nextLabel, className = '' }: ScrollRailProps) {
  const trackRef = useRef<HTMLUListElement>(null)
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)

  const update = useCallback(() => {
    const el = trackRef.current
    if (!el) return
    const { scrollLeft, scrollWidth, clientWidth } = el
    setCanScrollPrev(scrollLeft > 1)
    setCanScrollNext(scrollLeft + clientWidth < scrollWidth - 1)
  }, [])

  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    update()
    const frame = requestAnimationFrame(update)

    el.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)

    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(update) : null
    observer?.observe(el)
    for (const child of Array.from(el.children)) observer?.observe(child)

    return () => {
      cancelAnimationFrame(frame)
      el.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      observer?.disconnect()
    }
  }, [update])

  const scrollByDirection = useCallback(
    (direction: 1 | -1) => {
      const el = trackRef.current
      if (!el) return
      const step = Math.max(1, Math.round(el.clientWidth * 0.8))
      el.scrollBy({
        left: direction * step,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      })
    },
    [],
  )

  const hasOverflow = canScrollPrev || canScrollNext

  return (
    <div className={`relative ${className}`}>
      <style>{RAIL_CSS}</style>
      <ul
        ref={trackRef}
        aria-label={ariaLabel}
        className="scrollrail flex snap-x snap-proximity gap-4 overflow-x-auto pb-2"
      >
        {children}
      </ul>

      {hasOverflow && (
        <div className="scrollrail__controls mt-4 flex items-center justify-end gap-2">
          <button
            type="button"
            aria-label={prevLabel}
            disabled={!canScrollPrev}
            onClick={() => scrollByDirection(-1)}
            className="u-step inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-paper text-ink hover:border-gold hover:bg-cream disabled:pointer-events-none disabled:opacity-40"
          >
            <ChevronLeft aria-hidden="true" className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label={nextLabel}
            disabled={!canScrollNext}
            onClick={() => scrollByDirection(1)}
            className="u-step inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-paper text-ink hover:border-gold hover:bg-cream disabled:pointer-events-none disabled:opacity-40"
          >
            <ChevronRight aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  )
}
