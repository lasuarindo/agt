import type { ReactNode } from 'react'
import { Guilloche } from '@/shared/ui/Guilloche'

export interface PageHeroFact {
  value: string
  label?: string
}

interface PageHeroProps {
  /** Section id; the heading gets `${id}-h`. */
  id?: string
  /** Small-caps label beside the boxed index. */
  eyebrow: string
  /** Boxed index, `AG` by default (statement hero motif). */
  index?: string
  title: ReactNode
  lead?: ReactNode
  actions?: ReactNode
  /** Docked facts under the hairline; tabular numerals. */
  facts?: PageHeroFact[]
  /** Bottom motif text; the boxed `2017` is rendered before it. */
  motif?: string
  children?: ReactNode
}

/**
 * Statement hero shared by the inner pages: boxed index + small-caps eyebrow,
 * one statement headline, optional lead/actions, then the docked facts under a
 * gold hairline. One idea per page, flat cream ground, no gradient or blur.
 * Carries the page's only entrance (`m-enter`).
 */
export function PageHero({
  id = 'hero',
  eyebrow,
  index = 'AG',
  title,
  lead,
  actions,
  facts,
  motif,
  children,
}: PageHeroProps) {
  const headingId = `${id}-h`

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="m-enter relative overflow-hidden bg-cream text-ink"
    >
      <Guilloche className="pointer-events-none absolute -right-40 -top-24 h-[40rem] w-[40rem] text-gold opacity-20 md:-right-24 md:opacity-25" />

      <div className="wrap relative py-20 md:py-24">
        <div className="mb-8 flex items-center gap-3">
          <span className="inline-flex h-6 items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-gold-deep">
            <span className="inline-flex h-6 items-center border border-line px-2 tabular-nums">{index}</span>
            <span>{eyebrow}</span>
          </span>
          <span aria-hidden="true" className="h-px flex-1 bg-line" />
        </div>

        <h1
          id={headingId}
          className="max-w-[24ch] text-4xl font-normal leading-[1.05] tracking-[-0.04em] md:text-6xl"
        >
          {title}
        </h1>

        {lead && (
          <div className="mt-6 max-w-[62ch] text-base leading-relaxed text-muted md:text-lg">{lead}</div>
        )}

        {actions && <div className="mt-8 flex flex-col gap-3 sm:flex-row">{actions}</div>}

        {motif && (
          <p className="mt-16 inline-flex items-center gap-3 border-t border-line pt-3 text-xs font-medium uppercase tracking-[0.18em] text-gold-deep">
            <span className="inline-flex h-6 items-center border border-line px-2 tabular-nums">2017</span>
            <span>{motif}</span>
          </p>
        )}

        {facts && facts.length > 0 && (
          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-4">
            {facts.map((fact) => (
              <div key={`${fact.label ?? ''}-${fact.value}`} className="group/fact">
                <span
                  aria-hidden="true"
                  className="mb-3 block h-px w-6 bg-line transition-all duration-300 group-hover/fact:w-12 group-hover/fact:bg-gold"
                />
                {fact.label && (
                  <dt className="text-xs font-medium uppercase tracking-[0.14em] text-muted">{fact.label}</dt>
                )}
                <dd className="mt-1 text-2xl font-normal tracking-tight tabular-nums md:text-3xl">{fact.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {children}
      </div>
    </section>
  )
}
