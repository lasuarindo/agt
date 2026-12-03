import { useTranslation } from 'react-i18next'
import { Section } from '@/shared/ui/Section'

/** Signature diagram: five stacked security bands with station codes, held still. */
export default function SecurityLayersSection() {
  const { t } = useTranslation('home')

  const layers = [1, 2, 3, 4, 5].map((n) => ({
    label: t(`technologySection.feat${n}Subtitle`),
    title: t(`technologySection.feat${n}Title`),
  }))

  return (
    <Section
      id="technology"
      eyebrow={t('technologySection.eyebrow')}
      index="02"
      title={`${t('technologySection.titlePre')} ${t('technologySection.titleHighlight')}`}
      lead={t('technologySection.subtitle')}
      tone="cream"
    >
      <ol className="border-t border-line">
        {layers.map((layer, position) => (
          <li
            key={layer.label}
            className="grid grid-cols-[2.75rem_1fr_auto] items-center gap-4 border-b border-line bg-paper py-4 pl-3 pr-4 md:grid-cols-[4rem_1fr_auto] md:gap-6 md:py-5 md:pl-5 md:pr-6"
          >
            <span className="self-start text-xs font-medium tabular-nums text-gold-deep md:self-center">
              L0{position + 1}
            </span>
            <div className="min-w-0">
              <span className="block text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-muted">
                {layer.label}
              </span>
              <p className="mt-1 text-lg font-normal leading-snug tracking-tight md:text-xl">
                {layer.title}
              </p>
            </div>
            <span aria-hidden="true" className="h-px w-8 bg-gold" />
          </li>
        ))}
      </ol>

      <div className="mt-6 grid gap-4 border-t border-line pt-5 md:grid-cols-[10rem_1fr] md:gap-8">
        <div>
          <span className="block text-xs font-medium uppercase tracking-[0.16em] text-gold-deep">
            {t('technologySection.feat1Hl2Label')}
          </span>
          <span className="mt-1 block text-xl font-normal tracking-tight">
            {t('technologySection.feat1Hl2Value')}
          </span>
        </div>
        <p className="max-w-[60ch] text-sm leading-relaxed text-muted md:text-base">
          {t('homeContent.verificationLimit')}
        </p>
      </div>
    </Section>
  )
}
