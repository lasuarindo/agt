import { useTranslation } from 'react-i18next'
import { getClientsData } from '@/data/clients'
import { Section } from '@/ui/Section'

export default function TrustSection() {
  const { t } = useTranslation(['home', 'overview'])

  const clients = getClientsData(t).slice(0, 4)

  return (
    <Section
      id="proof"
      eyebrow={t('overview:clients.badge')}
      index="04"
      title={`${t('overview:clients.titlePre')} ${t('overview:clients.titleHighlight')} ${t('overview:clients.titlePost')}`}
      lead={t('homeContent.proofLead')}
      tone="cream"
    >
      <ul className="grid grid-cols-2 gap-px border border-line bg-line md:grid-cols-4">
        {clients.map((client) => (
          <li key={client.id} className="flex min-h-28 flex-col items-center justify-center bg-paper p-6 text-center">
            <span className="text-lg font-medium tracking-tight md:text-xl">{client.name}</span>
            <span className="mt-2 text-xs text-muted">
              {t('overview:clients.since')} {client.since}
            </span>
          </li>
        ))}
      </ul>
    </Section>
  )
}
