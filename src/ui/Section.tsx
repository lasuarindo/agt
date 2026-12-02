import type { CSSProperties, ReactNode } from 'react'

type Tone = 'paper' | 'cream' | 'ink'

interface SectionProps {
  id: string
  title: ReactNode
  children: ReactNode
  eyebrow?: string
  index?: string
  lead?: string
  tone?: Tone
  screens?: 1 | 2
}

const tones: Record<Tone, string> = {
  paper: 'bg-paper text-ink',
  cream: 'bg-cream text-ink',
  ink: 'bg-ink text-paper',
}

/** Every section: one idea, h2 first, equal edges, one or two screens tall. */
export function Section({
  id,
  title,
  children,
  eyebrow,
  index,
  lead,
  tone = 'paper',
  screens = 1,
}: SectionProps) {
  const style = { '--h': screens } as CSSProperties

  return (
    <section
      id={id}
      data-section
      style={style}
      className={`flex min-h-[calc(var(--h)_*_100svh)] flex-col justify-center py-20 md:py-24 ${tones[tone]}`}
    >
      <div className="wrap">
        <header className="mb-10 max-w-3xl md:mb-14">
          {eyebrow && (
            <div className="mb-4 flex items-center gap-3">
              <span className={`inline-flex min-h-6 items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] ${tone === 'ink' ? 'text-sand' : 'text-gold-deep'}`}>
                {index && (
                  <span className={`inline-flex h-6 items-center border px-2 tabular-nums ${tone === 'ink' ? 'border-sand/40' : 'border-line'}`}>
                    {index}
                  </span>
                )}
                <span>{eyebrow}</span>
              </span>
              <span aria-hidden="true" className={`h-px flex-1 ${tone === 'ink' ? 'bg-sand/40' : 'bg-line'}`} />
            </div>
          )}
          <h2 className="text-3xl font-normal leading-tight tracking-[-0.03em] md:text-5xl">
            {title}
          </h2>
          {lead && (
            <p className={`mt-5 text-base leading-relaxed md:text-lg ${tone === 'ink' ? 'text-paper/70' : 'text-muted'}`}>
              {lead}
            </p>
          )}
        </header>
        {children}
      </div>
    </section>
  )
}
