import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { useReducedMotion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { getClientsData } from '@/entities/clients'
import { Section } from '@/shared/ui/Section'
import {
  ClientMarkLogo,
  ClientMarquee,
} from '@/pages/home/components/ClientMarquee'
import { clientMeta, type ClientMarqueeVariant } from '@/pages/home/components/client-marquee-meta'

const MAX_CLIENTS = 8

/** Approved tile style for the home proof strip; variants live in the dev preview. */
const HOME_MARQUEE_VARIANT: ClientMarqueeVariant = 'stamp'

export default function TrustSection() {
  const { t } = useTranslation(['home', 'overview'])
  const reduceMotion = useReducedMotion()

  const unique = Array.from(new Map(getClientsData(t).map((client) => [client.name, client])).values())
  const clients = [...unique]
    .sort((a, b) => Number(Boolean(b.logo)) - Number(Boolean(a.logo)))
    .slice(0, MAX_CLIENTS)
  const since = t('overview:clients.since')

  return (
    <Section
      id="proof"
      eyebrow={t('overview:clients.badge')}
      title={`${t('overview:clients.titlePre')} ${t('overview:clients.titleHighlight')} ${t('overview:clients.titlePost')}`}
      lead={t('overview:clients.desc')}
      tone="cream"
    >
      {reduceMotion ? (
        <ul className="grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 md:grid-cols-4">
          {clients.map((client) => (
            <li key={client.id} className="flex min-h-28 items-center gap-3 bg-paper px-4 py-5">
              <span className="flex h-10 w-12 shrink-0 items-center justify-center border-r border-line pr-3">
                <ClientMarkLogo client={client} />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-base font-medium tracking-tight">{client.name}</span>
                <span className="mt-0.5 block truncate text-[0.625rem] uppercase tracking-[0.14em] text-muted">
                  {clientMeta(client, since)}
                </span>
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <ClientMarquee
          variant={HOME_MARQUEE_VARIANT}
          clients={clients}
          since={since}
          className="border-y border-line"
        />
      )}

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
