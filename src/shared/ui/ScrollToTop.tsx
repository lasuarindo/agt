import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import { useTranslation } from 'react-i18next'

const RADIUS = 22
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

/** Window scroll progress, sampled once per animation frame. */
function useScrollState() {
  const [state, setState] = useState({ progress: 0, y: 0 })

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const doc = document.documentElement
      const max = doc.scrollHeight - window.innerHeight
      const y = window.scrollY
      setState({ progress: max > 0 ? Math.min(1, Math.max(0, y / max)) : 0, y })
    }

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  return state
}

/** Global back-to-top control; the ring carries reading progress. */
export function ScrollToTop() {
  const { progress, y } = useScrollState()
  const reduceMotion = useReducedMotion()
  const { t } = useTranslation('common')
  const visible = y > 320

  const onTop = () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <button
      type="button"
      onClick={onTop}
      aria-label={t('backToTop')}
      aria-hidden={visible ? undefined : true}
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-6 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-line bg-paper text-gold-deep transition-[opacity,transform,background-color,border-color] duration-300 hover:border-gold hover:bg-cream md:right-6 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 opacity-0'
      }`}
    >
      <svg aria-hidden="true" viewBox="0 0 48 48" className="absolute h-full w-full -rotate-90">
        <circle cx="24" cy="24" r={RADIUS} fill="none" stroke="currentColor" strokeWidth="1" className="text-line" />
        <circle
          cx="24"
          cy="24"
          r={RADIUS}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
          className="text-gold-deep transition-[stroke-dashoffset] duration-150"
        />
      </svg>
      <ArrowUp aria-hidden="true" className="relative h-4 w-4" />
    </button>
  )
}
