import { useTranslation } from 'react-i18next'
import { Section } from '@/shared/ui/Section'

interface Layer {
  title: string
  subtitle: string
  desc: string
  specs: { label: string; value: string }[]
}

/**
 * The five security layers as five paper bands. Each band carries its `L01`-
 * `L05` station code, the layer statement and its technical ledger. This is the
 * expanded version of the home stack, so it stays a list, not a selector.
 */
export default function CoreTechnologySection() {
  const { t } = useTranslation('technology')
  const layers = t('core.layers', { returnObjects: true }) as Layer[]

  return (
    <Section
      id="core"
      eyebrow={t('core.eyebrow')}
      title={`${t('core.titlePre')} ${t('core.titleHighlight')}`}
      lead={t('core.subtitle')}
      tone="paper"
    >
      <ol className="border-t border-line">
        {layers.map((layer, index) => (
          <li
            key={layer.title}
            className="grid gap-5 border-b border-line py-8 md:grid-cols-[5rem_1fr_16rem] md:gap-8 md:py-10"
          >
            <div className="flex items-start gap-3 md:block">
              <span className="text-xs font-medium tabular-nums tracking-[0.18em] text-gold-deep">
                L0{index + 1}
              </span>
              <span aria-hidden="true" className="mt-2 hidden h-px w-8 bg-gold md:block" />
            </div>

            <div className="min-w-0">
              <h3 className="text-2xl font-normal tracking-tight md:text-3xl">{layer.title}</h3>
              <p className="mt-1 text-[0.625rem] font-medium uppercase tracking-[0.16em] text-muted">
                {layer.subtitle}
              </p>
              <p className="mt-4 max-w-[62ch] text-sm leading-relaxed text-muted md:text-base">
                {layer.desc}
              </p>
            </div>

            <dl className="self-start border border-line bg-cream p-4">
              <div className="mb-3 border-b border-line pb-2">
                <dt className="text-[0.625rem] font-medium uppercase tracking-[0.14em] text-gold-deep">
                  {t('core.specTitle')}
                </dt>
              </div>
              {layer.specs.map((spec) => (
                <div key={spec.label} className="flex items-baseline justify-between gap-4 border-b border-line/70 py-1.5 last:border-0">
                  <dt className="text-xs text-muted">{spec.label}</dt>
                  <dd className="text-right text-xs font-medium tabular-nums">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ol>

      <p className="mt-6 text-xs font-medium uppercase tracking-[0.16em] text-gold-deep">
        AG / L01-L05
      </p>
    </Section>
  )
}
