import { useTranslation } from 'react-i18next'
import { Section } from '@/shared/ui/Section'

interface Metric {
  label: string
  desc: string
}

/**
 * Six static facts. Values are display constants already carried by the page;
 * labels and descriptions come from `performance.metrics`. Nothing counts up.
 */
const METRIC_VALUES = [
  { value: '100', suffix: 'M' },
  { value: '15', suffix: 'x' },
  { value: '32', suffix: 'char' },
  { value: '5', suffix: '' },
  { value: '25', suffix: '%' },
  { value: 'ISO', suffix: '' },
]

export default function PerformanceMetricsSection() {
  const { t } = useTranslation('technology')
  const metrics = t('performance.metrics', { returnObjects: true }) as Metric[]

  return (
    <Section
      id="performance"
      eyebrow={t('performance.eyebrow')}
      title={`${t('performance.titlePre')} ${t('performance.titleHighlight')}`}
      lead={t('performance.subtitle')}
      tone="paper"
    >
      <dl className="grid grid-cols-2 gap-px border border-line bg-line md:grid-cols-3">
        {metrics.map((metric, index) => {
          const display = METRIC_VALUES[index] ?? METRIC_VALUES[0]
          return (
            <div key={metric.label} className="bg-paper p-5 md:p-6">
              <dd className="text-3xl font-normal tracking-tight tabular-nums md:text-4xl">
                {display.value}
                {display.suffix && <span className="ml-1 text-base text-gold-deep md:text-lg">{display.suffix}</span>}
              </dd>
              <dt className="mt-3 text-xs font-medium uppercase tracking-[0.14em] text-gold-deep">
                {metric.label}
              </dt>
              <p className="mt-2 text-xs leading-relaxed text-muted md:text-sm">{metric.desc}</p>
            </div>
          )
        })}
      </dl>
    </Section>
  )
}
