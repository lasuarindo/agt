import type { ReactNode } from 'react'

type Tone = 'paper' | 'cream' | 'ink' | 'ink-soft'

interface SectionProps {
  id: string
  title: ReactNode
  children: ReactNode
  eyebrow?: string
  index?: string
  lead?: string
  tone?: Tone
  rule?: 'full' | 'short'
}

const tones: Record<Tone, string> = {
  paper: 'bg-paper text-ink',
  cream: 'bg-cream text-ink',
  ink: 'bg-ink text-paper',
  'ink-soft': 'bg-ink-soft text-paper',
}

/** Every section: one idea, h2 first, equal edges, content-sized. */
export function Section({
  id,
  title,
  children,
  eyebrow,
  index,
  lead,
  tone = 'paper',
  rule = 'full',
}: SectionProps) {
  const isDark = tone === 'ink' || tone === 'ink-soft'

  return (
    <section
      id={id}
      data-section
      className={`py-20 md:py-24 ${tones[tone]}`}
    >
      <div className="wrap">
        <header className="mb-10 max-w-3xl md:mb-14">
          {eyebrow && (
            <div className="mb-4 flex items-center gap-3">
              <span className={`inline-flex min-h-6 items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] ${isDark ? 'text-sand' : 'text-gold-deep'}`}>
                {index && (
                  <span className={`inline-flex h-6 items-center border px-2 tabular-nums ${isDark ? 'border-sand/40' : 'border-line'}`}>
                    {index}
                  </span>
                )}
                <span>{eyebrow}</span>
              </span>
              <span aria-hidden="true" className={`h-px ${rule === 'short' ? 'w-16 md:w-24' : 'flex-1'} ${isDark ? 'bg-sand/40' : 'bg-line'}`} />
            </div>
          )}
          <h2 className="text-3xl font-normal leading-tight tracking-[-0.03em] md:text-5xl">
            {title}
          </h2>
          {lead && (
            // Reading measure: keep body lines short so long sections stay readable.
            <p className={`mt-5 max-w-[62ch] text-base leading-relaxed md:text-lg ${isDark ? 'text-paper/70' : 'text-muted'}`}>
              {lead}
            </p>
          )}
        </header>
        {children}
      </div>
    </section>
  )
}
