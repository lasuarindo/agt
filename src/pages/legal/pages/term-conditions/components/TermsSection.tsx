import type { ReactNode } from 'react'
import iconMap from '@/pages/legal/pages/term-conditions/components/IconMap'

/**
 * One terms section: h2 first, icon in a square, body at reading measure.
 * Square editorial surface; no card, shadow or entrance animation.
 */
export default function TermsSection({ id, title, icon, children }: {
  id: string
  title: string
  icon: string
  children: ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-line pt-6">
      <div className="flex items-center gap-3">
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-line bg-cream text-gold-deep">
          {iconMap[icon]}
        </span>
        <h2 className="text-2xl font-normal tracking-tight md:text-3xl">{title}</h2>
      </div>
      <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted md:text-base">{children}</div>
    </section>
  )
}
