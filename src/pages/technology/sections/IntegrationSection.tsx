import { useTranslation } from 'react-i18next'
import { Section } from '@/shared/ui/Section'

interface Integration {
  title: string
  desc: string
}

/**
 * End-to-end integration as one ordered ledger: the system flow reads top to
 * bottom, each row naming a real module. No terminal mock-up or invented data.
 */
export default function IntegrationSection() {
  const { t } = useTranslation('technology')
  const integrations = t('integration.integrations', { returnObjects: true }) as Integration[]

  return (
    <Section
      id="integration"
      eyebrow={t('integration.eyebrow')}
      title={`${t('integration.titlePre')} ${t('integration.titleHighlight')}`}
      lead={t('integration.desc')}
      tone="cream"
    >
      <div className="flex items-center gap-3 border-b border-line pb-3">
        <span className="text-[0.625rem] font-medium uppercase tracking-[0.16em] text-gold-deep">
          {t('integration.flow')}
        </span>
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
      </div>

      <ol>
        {integrations.map((integration, index) => (
          <li
            key={integration.title}
            className="grid gap-3 border-b border-line py-5 sm:grid-cols-[3rem_14rem_1fr] sm:gap-6 sm:items-baseline"
          >
            <span className="text-xs font-medium tabular-nums tracking-[0.18em] text-gold-deep">
              0{index + 1}
            </span>
            <h3 className="text-base tracking-tight md:text-lg">{integration.title}</h3>
            <p className="max-w-[62ch] text-sm leading-relaxed text-muted">{integration.desc}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
