import { useTranslation } from 'react-i18next'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { getClientsData, sortClientsByYear } from '@/entities/clients'
import { ClientCard } from '@/pages/partners/components/ClientCard'
import { Section } from '@/shared/ui/Section'

/** How many brand marks the partners page previews before linking out. */
const PREVIEW_COUNT = 6

/**
 * Client proof on `/partners`: a short preview of real records, four facts, and
 * one link to the full directory. The detail dialog lives on Our Clients only.
 */
export default function ClientsSection() {
  const { t } = useTranslation('partners')

  const clients = getClientsData(t)
  const preview = [...sortClientsByYear(clients, 'desc')]
    .sort((a, b) => Number(Boolean(b.logo)) - Number(Boolean(a.logo)))
    .slice(0, PREVIEW_COUNT)

  const stats = [
    { value: t('clients.stat1Value'), label: t('clients.stat1Label') },
    { value: t('clients.stat2Value'), label: t('clients.stat2Label') },
    { value: t('clients.stat3Value'), label: t('clients.stat3Label') },
    { value: t('clients.stat4Value'), label: t('clients.stat4Label') },
  ]

  return (
    <Section
      id="clients"
      eyebrow={t('clients.badge')}
      title={`${t('clients.titlePre')} ${t('clients.titleHighlight')}`}
      lead={t('clients.subtitle')}
      tone="cream"
    >
      <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {preview.map((client) => (
          <li key={client.id}>
            <ClientCard client={client} />
          </li>
        ))}
      </ul>

      <dl className="mt-8 grid grid-cols-2 gap-px border border-line bg-line md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-cream p-4 md:p-5">
            <dd className="text-xl font-normal tracking-tight tabular-nums md:text-2xl">{stat.value}</dd>
            <dt className="mt-1 text-[0.625rem] uppercase tracking-[0.14em] text-muted">{stat.label}</dt>
          </div>
        ))}
      </dl>

      <Link
        to="/partners/our-client"
        className="group mt-8 flex flex-col gap-4 border border-line bg-paper p-5 transition-colors duration-200 hover:bg-cream md:flex-row md:items-center md:justify-between md:p-6"
      >
        <span className="min-w-0">
          <span className="block text-lg tracking-tight md:text-xl">{t('clients.ctaTitle')}</span>
          <span className="mt-1 block max-w-[68ch] text-sm leading-relaxed text-muted">
            {t('clients.ctaDesc')}
          </span>
        </span>
        <span className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-gold-deep">
          {t('clients.ctaLabel')}
          <ArrowUpRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </span>
      </Link>
    </Section>
  )
}
