import { useTranslation } from 'react-i18next'
import { Section } from '@/ui/Section'

/** One still diagram: the five named security layers, no motion, no gradient. */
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
      title={`${t('technologySection.titlePre')} ${t('technologySection.titleHighlight')}`}
      lead={t('technologySection.subtitle')}
      tone="cream"
    >
      <ol className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
        {layers.map((layer) => (
          <li key={layer.label} className="bg-paper p-5 md:p-6">
            <span className="text-xs font-medium uppercase tracking-[0.16em] text-gold-deep">
              {layer.label}
            </span>
            <p className="mt-3 text-lg font-normal leading-snug tracking-tight md:text-xl">{layer.title}</p>
            <span aria-hidden="true" className="mt-6 block h-px w-8 bg-gold" />
          </li>
        ))}
      </ol>
    </Section>
  )
}
