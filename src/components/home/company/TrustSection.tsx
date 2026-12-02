import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { getClientsData, type Client } from '@/data/clients'
import { Section } from '@/ui/Section'

function ClientMark({ client, since }: { client: Client; since: string }) {
  const [logoFailed, setLogoFailed] = useState(false)

  return (
    <li className="flex min-h-32 flex-col items-center justify-center gap-3 bg-paper p-6 text-center">
      <span className="flex h-12 w-full items-center justify-center">
        {client.logo && !logoFailed ? (
          <img
            src={client.logo}
            alt={client.name}
            decoding="async"
            onError={() => setLogoFailed(true)}
            className="max-h-12 max-w-full object-contain"
          />
        ) : (
          <span
            aria-hidden="true"
            className="flex h-12 w-12 items-center justify-center rounded-xl border border-line text-lg font-medium text-gold-deep"
          >
            {client.name.charAt(0)}
          </span>
        )}
      </span>
      <span className="text-base font-medium tracking-tight md:text-lg">{client.name}</span>
      <span className="text-xs text-muted">
        {since} {client.since}
      </span>
    </li>
  )
}

export default function TrustSection() {
  const { t } = useTranslation(['home', 'overview'])

  const unique = Array.from(new Map(getClientsData(t).map((client) => [client.name, client])).values())
  const clients = [...unique]
    .sort((a, b) => Number(Boolean(b.logo)) - Number(Boolean(a.logo)))
    .slice(0, 4)
  const since = t('overview:clients.since')

  return (
    <Section
      id="proof"
      eyebrow={t('overview:clients.badge')}
      index="04"
      title={`${t('overview:clients.titlePre')} ${t('overview:clients.titleHighlight')} ${t('overview:clients.titlePost')}`}
      lead={t('overview:clients.desc')}
      tone="cream"
    >
      <ul className="grid grid-cols-2 gap-px border border-line bg-line md:grid-cols-4">
        {clients.map((client) => (
          <ClientMark key={client.id} client={client} since={since} />
        ))}
      </ul>
    </Section>
  )
}
