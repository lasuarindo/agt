import ProcessBands from '@/pages/services/sections/process/ProcessBands'
import ProcessLedger from '@/pages/services/sections/process/ProcessLedger'
import ProcessRail from '@/pages/services/sections/process/ProcessRail'
import ProcessSplit from '@/pages/services/sections/process/ProcessSplit'

interface Variant {
  code: string
  name: string
  note: string
  anchor: string
  Component: typeof ProcessLedger
}

const VARIANTS: Variant[] = [
  {
    code: 'A',
    name: 'Ledger',
    note: 'Berurutan, ringkas, paling dekat dengan bahasa halaman lain.',
    anchor: 'varian-a',
    Component: ProcessLedger,
  },
  {
    code: 'B',
    name: 'Split',
    note: 'Grid dua kolom, ringkasan dan dukungan menempel di samping.',
    anchor: 'varian-b',
    Component: ProcessSplit,
  },
  {
    code: 'C',
    name: 'Rail',
    note: 'Garis waktu vertikal dengan node berlian, terasa seperti perjalanan.',
    anchor: 'varian-c',
    Component: ProcessRail,
  },
  {
    code: 'D',
    name: 'Bands',
    note: 'Band lebar dengan angka besar dan latar bergantian untuk milestone.',
    anchor: 'varian-d',
    Component: ProcessBands,
  },
]

/**
 * Dev-only comparison of the four process layouts. Same i18n data in every
 * variant; the only differences are composition and density. Not shipped: the
 * route is registered behind `import.meta.env.DEV`.
 */
export default function ProcessVariantsPreview() {
  return (
    <div>
      <section className="bg-cream">
        <div className="wrap py-12 md:py-16">
          <p className="inline-flex h-6 items-center border border-line bg-paper px-2 text-xs font-medium uppercase tracking-[0.18em] text-gold-deep">
            Dev preview
          </p>
          <h1 className="mt-6 max-w-[22ch] text-3xl font-normal leading-tight tracking-[-0.03em] md:text-5xl">
            Alur implementasi: empat varian
          </h1>
          <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-muted">
            Data yang sama dari <code className="text-sm text-ink">services.process</code> ditata
            dengan empat komposisi berbeda. Pilih yang paling cocok dengan ritme halaman Services.
          </p>

          <ul className="mt-8 flex flex-wrap gap-2">
            {VARIANTS.map((variant) => (
              <li key={variant.code}>
                <a
                  href={`#${variant.anchor}`}
                  className="inline-flex min-h-11 items-center gap-2 border border-line bg-paper px-4 text-sm text-ink transition-colors hover:border-gold"
                >
                  <span className="text-xs tabular-nums text-gold-deep">{variant.code}</span>
                  {variant.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {VARIANTS.map((variant) => {
        const Component = variant.Component
        return (
          <div key={variant.code} id={variant.anchor} className="scroll-mt-20">
            <div className="bg-paper">
              <div className="wrap flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-line py-4">
                <span className="inline-flex h-6 items-center border border-line px-2 text-xs font-medium tabular-nums text-gold-deep">
                  {variant.code}
                </span>
                <p className="text-xs font-medium uppercase tracking-[0.16em]">{variant.name}</p>
                <p className="text-sm text-muted">{variant.note}</p>
              </div>
            </div>
            <Component id={`process-${variant.code.toLowerCase()}`} />
          </div>
        )
      })}
    </div>
  )
}
