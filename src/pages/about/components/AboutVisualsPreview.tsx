import { VerificationDiagram } from '@/pages/about/components/VerificationDiagram'
import {
  ConvictionVariant,
  type ConvictionCopy,
  type ConvictionLayout,
  type ValuesVariant,
} from '@/pages/about/components/ConvictionVariants'

const LAYOUTS: { id: ConvictionLayout; label: string; note: string }[] = [
  { id: 'panels', label: '1 · Panels', note: 'Bordered plates with a watermark; values as a hairline grid (matches live).' },
  { id: 'spread', label: '2 · Spread', note: 'No cards: a two-column spread split by a hairline; values as a definition list.' },
  { id: 'manifesto', label: '3 · Manifesto', note: 'Mission and vision as large statements; values as a compact index.' },
]

const COPIES: { id: ConvictionCopy; label: string; note: string }[] = [
  { id: 'current', label: 'Copy · current', note: 'Existing i18n strings.' },
  { id: 'tight', label: 'Copy · tight (draft)', note: 'Same claims, fewer words. Preview only, not in the locale files.' },
]

const VALUES: { id: ValuesVariant; label: string; note: string }[] = [
  { id: 'grid', label: 'Values · grid', note: 'Hairline cells with icon, title and description.' },
  { id: 'list', label: 'Values · list', note: 'Two-column definition list.' },
  { id: 'stamps', label: 'Values · stamps', note: 'Large icon watermark, short measure.' },
  { id: 'index', label: 'Values · index', note: 'Title-led rows with the description beside them.' },
  { id: 'thread', label: 'Values · thread', note: 'Index rows connected by one continuous hairline.' },
  { id: 'selector', label: 'Values · selector', note: 'One value at a time; the least reading at once.' },
]

/** Dev-only preview for the About variants; not linked from the site. */
export default function AboutVisualsPreview() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <div className="wrap py-16">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-gold-deep">Dev preview</p>
        <h1 className="mt-3 text-3xl tracking-tight md:text-4xl">About visuals</h1>
        <p className="mt-2 max-w-[60ch] text-muted">
          Verification specimen, three mission/vision compositions, and a copy comparison.
        </p>
      </div>

      <VerificationDiagram />

      {LAYOUTS.map((layout) => (
        <section key={layout.id} className="mt-14">
          <div className="wrap">
            <h2 className="text-2xl tracking-tight md:text-3xl">{layout.label}</h2>
            <p className="mt-2 max-w-[60ch] text-muted">{layout.note}</p>
          </div>
          <div className="mt-6 border-y border-line">
            <ConvictionVariant layout={layout.id} />
          </div>
        </section>
      ))}

      <section className="mt-14">
        <div className="wrap">
          <h2 className="text-2xl tracking-tight md:text-3xl">Values variants</h2>
          <p className="mt-2 max-w-[60ch] text-muted">
            Mission and vision stay in the spread composition above; only the values block changes.
          </p>
        </div>

        <div className="mt-6 grid gap-px border-y border-line bg-line lg:grid-cols-2">
          {VALUES.map((variant) => (
            <div key={variant.id} className="bg-cream">
              <div className="wrap pt-6">
                <h3 className="text-sm font-medium uppercase tracking-[0.14em] text-gold-deep">{variant.label}</h3>
                <p className="mt-1 text-xs text-muted">{variant.note}</p>
              </div>
              <ConvictionVariant layout="spread" valuesVariant={variant.id} valuesOnly />
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <div className="wrap">
          <h2 className="text-2xl tracking-tight md:text-3xl">Copy comparison</h2>
          <p className="mt-2 max-w-[60ch] text-muted">
            Same spread layout, two copy sets. Pick one before it moves into the locale files.
          </p>
        </div>

        <div className="mt-6 grid gap-px border-y border-line bg-line lg:grid-cols-2">
          {COPIES.map((copy) => (
            <div key={copy.id} className="bg-cream">
              <div className="wrap flex items-baseline gap-3 pt-6">
                <h3 className="text-sm font-medium uppercase tracking-[0.14em] text-gold-deep">{copy.label}</h3>
                <span aria-hidden="true" className="h-px w-8 bg-line" />
                <p className="text-xs text-muted">{copy.note}</p>
              </div>
              <ConvictionVariant layout="spread" copy={copy.id} />
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
