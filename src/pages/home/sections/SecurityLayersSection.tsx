import { useState } from 'react'
import { ShieldCheck } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import type { TFunction } from 'i18next'
import { Section } from '@/shared/ui/Section'

interface Layer {
  label: string
  title: string
  desc: string
}

function LayerDetail({ layer, t }: { layer: Layer; t: TFunction }) {
  return (
    <>
      <div className="flex items-center gap-3">
        <span className="text-xs font-medium uppercase tracking-[0.18em] text-gold-deep">
          {layer.label}
        </span>
        <span aria-hidden="true" className="h-px w-8 bg-gold" />
      </div>

      <h3 className="mt-4 text-2xl font-normal tracking-tight md:text-3xl">{layer.title}</h3>
      <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-muted md:text-base">{layer.desc}</p>

      <div className="mt-8 flex items-center gap-3 border-t border-line pt-4">
        <span className="text-[0.625rem] font-medium uppercase tracking-[0.18em] text-gold-deep">
          AG / L01-L05
        </span>
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
      </div>
    </>
  )
}

/** Signature diagram: five layers as a selectable index, with one still detail panel. */
export default function SecurityLayersSection() {
  const { t } = useTranslation('home')
  const [open, setOpen] = useState(0)

  const layers: Layer[] = [1, 2, 3, 4, 5].map((n) => ({
    label: t(`technologySection.feat${n}Subtitle`),
    title: t(`technologySection.feat${n}Title`),
    desc: t(`technologySection.feat${n}Desc`),
  }))

  const active = layers[open] ?? layers[0]

  return (
    <Section
      id="technology"
      eyebrow={t('technologySection.eyebrow')}
      title={`${t('technologySection.titlePre')} ${t('technologySection.titleHighlight')}`}
      lead={t('technologySection.subtitle')}
      tone="cream"
    >
      <div className="grid gap-6 md:grid-cols-[minmax(0,20rem)_1fr] md:gap-10">
        <div className="border-t border-line">
          {layers.map((layer, position) => {
            const isActive = open === position

            return (
              <div key={layer.label} className="border-b border-line">
                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setOpen(position)}
                  className={`grid w-full grid-cols-[3rem_1fr] items-center gap-4 py-4 pr-3 text-left transition-colors duration-200 ${
                    isActive ? 'bg-paper text-ink' : 'text-muted hover:bg-paper/60 hover:text-ink'
                  }`}
                >
                  <span className={`text-xs font-medium tabular-nums ${isActive ? 'text-gold-deep' : 'text-muted'}`}>
                    L0{position + 1}
                  </span>
                  <span className="text-base font-normal tracking-tight md:text-lg">{layer.title}</span>
                </button>

                {isActive && (
                  <div id="layer-detail" className="bg-paper px-4 pb-5 md:hidden">
                    <div className="border-t border-line pt-4">
                      <LayerDetail layer={layer} t={t} />
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <div className="hidden border border-line bg-paper p-6 md:block md:p-8">
          <LayerDetail layer={active} t={t} />
        </div>
      </div>

      <div className="mt-10 grid gap-4 border-t border-line pt-5 md:grid-cols-[10rem_1fr] md:gap-8">
        <div>
          <span className="block text-xs font-medium uppercase tracking-[0.16em] text-gold-deep">
            {t('technologySection.feat1Hl2Label')}
          </span>
          <span className="mt-1 block text-xl font-normal tracking-tight">
            {t('technologySection.feat1Hl2Value')}
          </span>
        </div>
        <p className="flex max-w-[60ch] items-start gap-2 text-sm leading-relaxed text-muted md:text-base">
          <ShieldCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
          {t('homeContent.verificationLimit')}
        </p>
      </div>
    </Section>
  )
}
