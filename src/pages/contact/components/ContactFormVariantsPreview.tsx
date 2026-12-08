import type { ComponentType } from 'react'
import ContactFormSection from '@/pages/contact/sections/ContactFormSection'
import FormDark from '@/pages/contact/sections/form/FormDark'
import FormFocus from '@/pages/contact/sections/form/FormFocus'
import FormRows from '@/pages/contact/sections/form/FormRows'
import FormSheet from '@/pages/contact/sections/form/FormSheet'
import FormWide from '@/pages/contact/sections/form/FormWide'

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
    name: 'Split',
    note: 'Versi sekarang: form di kiri, waktu respons dan jaminan di rail kanan.',
    anchor: 'varian-a',
    Component: ContactFormSection,
  },
  {
    code: 'B',
    name: 'Focus',
    note: 'Satu kolom sempit, panel pendukung dipindah ke strip di bawah.',
    anchor: 'varian-b',
    Component: FormFocus,
  },
  {
    code: 'C',
    name: 'Dark',
    note: 'Form di lembar kertas, fakta respons berada di bidang ink.',
    anchor: 'varian-c',
    Component: FormDark,
  },
  {
    code: 'D',
    name: 'Rows',
    note: 'Label di kiri, field di kanan, satu hairline per baris seperti dokumen.',
    anchor: 'varian-d',
    Component: FormRows,
  },
  {
    code: 'E',
    name: 'Refactor',
    note: 'Field dari konfigurasi, validasi inline lokal, satu lembar dengan strip identitas.',
    anchor: 'varian-e',
    Component: FormSheet,
  },
  {
    code: 'F',
    name: 'Wide',
    note: 'Grid field tiga kolom, aksi di band cream bawah, paling padat.',
    anchor: 'varian-f',
    Component: FormWide,
  },
]

/**
 * Dev-only comparison of four contact-form compositions. Same fields, same
 * state machine, same copy; only the layout changes.
 */
export default function ContactFormVariantsPreview() {
  return (
    <div>
      <section className="bg-cream">
        <div className="wrap py-12 md:py-16">
          <p className="inline-flex h-6 items-center border border-line bg-paper px-2 text-xs font-medium uppercase tracking-[0.18em] text-gold-deep">
            Dev preview
          </p>
          <h1 className="mt-6 max-w-[22ch] text-3xl font-normal leading-tight tracking-[-0.03em] md:text-5xl">
            Form kontak: empat varian
          </h1>
          <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-muted">
            Field, validasi, dan perilaku kirim yang sama, ditata dengan empat komposisi berbeda.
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
            <Component id={`contact-form-${variant.code.toLowerCase()}`} />
          </div>
        )
      })}
    </div>
  )
}
