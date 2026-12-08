import type { ComponentType } from 'react'
import InvestorLedger from '@/pages/partners/sections/investors/InvestorLedger'
import InvestorFeature from '@/pages/partners/sections/investors/InvestorFeature'
import InvestorGrid from '@/pages/partners/sections/investors/InvestorGrid'
import InvestorIndex from '@/pages/partners/sections/investors/InvestorIndex'
import InvestorCompactGrid from '@/pages/partners/sections/investors/InvestorCompactGrid'
import InvestorRail from '@/pages/partners/sections/investors/InvestorRail'
import InvestorRegister from '@/pages/partners/sections/investors/InvestorRegister'
import InvestorSplitIndex from '@/pages/partners/sections/investors/InvestorSplitIndex'

interface Variant {
  code: string
  name: string
  note: string
  anchor: string
  Component: ComponentType<{ id?: string }>
}

const VARIANTS: Variant[] = [
  {
    code: 'A',
    name: 'Ledger',
    note: 'Versi lama: baris ledger dengan ringkasan di bawah, disimpan sebagai pembanding.',
    anchor: 'varian-a',
    Component: InvestorLedger,
  },
  {
    code: 'B',
    name: 'Grid',
    note: 'Dinding sel sejajar, setiap record setara, CTA menutup dinding.',
    anchor: 'varian-b',
    Component: InvestorGrid,
  },
  {
    code: 'C',
    name: 'Feature',
    note: 'Record pertama jadi piring besar, sisanya daftar ringkas di samping.',
    anchor: 'varian-c',
    Component: InvestorFeature,
  },
  {
    code: 'D',
    name: 'Index gelap',
    note: 'Ledger di atas bidang ink, penutup halaman terasa lebih tegas.',
    anchor: 'varian-d',
    Component: InvestorIndex,
  },
  {
    code: 'E',
    name: 'Rail',
    note: 'Garis waktu vertikal dengan node berlian, tahun memimpin tiap baris.',
    anchor: 'varian-e',
    Component: InvestorRail,
  },
  {
    code: 'F',
    name: 'Register',
    note: 'Satu baris padat per mitra dengan kolom sejajar, tanpa kartu.',
    anchor: 'varian-f',
    Component: InvestorRegister,
  },
  {
    code: 'G',
    name: 'Split index',
    note: 'Kolom baca tunggal dengan indeks lengket dan satu aksi di samping.',
    anchor: 'varian-g',
    Component: InvestorSplitIndex,
  },
  {
    code: 'H',
    name: 'Grid rapat',
    note: 'Tiga kolom kecil, tanpa panel CTA besar; paling ringan untuk dibaca.',
    anchor: 'varian-h',
    Component: InvestorCompactGrid,
  },
]

/**
 * Dev-only comparison of four `Investor & Backer` layouts. Same entity records
 * and same copy in every variant; only composition and tone differ.
 */
export default function InvestorVariantsPreview() {
  return (
    <div>
      <section className="bg-cream">
        <div className="wrap py-12 md:py-16">
          <p className="inline-flex h-6 items-center border border-line bg-paper px-2 text-xs font-medium uppercase tracking-[0.18em] text-gold-deep">
            Dev preview
          </p>
          <h1 className="mt-6 max-w-[22ch] text-3xl font-normal leading-tight tracking-[-0.03em] md:text-5xl">
            Investor &amp; Backer: empat varian
          </h1>
          <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-muted">
            Data investor yang sama ditata dengan empat komposisi berbeda. Pilih yang paling
            cocok dengan ritme halaman Partners.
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
            <Component id={`investors-${variant.code.toLowerCase()}`} />
          </div>
        )
      })}
    </div>
  )
}
