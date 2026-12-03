import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { getClientsData, type Client } from '@/entities/clients'
import { Section } from '@/shared/ui/Section'

const MAX_CLIENTS = 8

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

function ComingSoonMark({ label }: { label: string }) {
  return (
    <li className="flex min-h-32 flex-col items-center justify-center gap-3 bg-paper p-6 text-center">
      <span
        aria-hidden="true"
        className="flex h-12 w-12 items-center justify-center rounded-xl border border-dashed border-line text-gold-deep"
      >
        ·
      </span>
      <span className="text-base font-medium tracking-tight md:text-lg">{label}</span>
    </li>
  )
}

export default function TrustSection() {
  const { t } = useTranslation(['home', 'overview'])

  const unique = Array.from(new Map(getClientsData(t).map((client) => [client.name, client])).values())
  const clients = [...unique]
    .sort((a, b) => Number(Boolean(b.logo)) - Number(Boolean(a.logo)))
    .slice(0, MAX_CLIENTS)
  const emptySlots = Math.max(0, MAX_CLIENTS - clients.length)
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
        {Array.from({ length: emptySlots }, (_, index) => (
          <ComingSoonMark key={`coming-${index}`} label={t('homeContent.comingSoon')} />
        ))}
      </ul>

      <Link
        to="/partners/our-client"
        className="u-underline mt-8 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-gold-deep"
      >
        {t('homeContent.viewAllClients')}
        <ArrowRight aria-hidden="true" className="h-4 w-4" />
      </Link>
    </Section>
  )
}