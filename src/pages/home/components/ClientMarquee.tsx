import { useState } from 'react'
import type { Client } from '@/entities/clients'
import Marquee from '@/vendor/react-fast-marquee'
import { clientMeta, type ClientMarqueeVariant } from '@/pages/home/components/client-marquee-meta'

export function ClientMarkLogo({ client }: { client: Client }) {
  const [logoFailed, setLogoFailed] = useState(false)

  if (client.logo && !logoFailed) {
    return (
      <img
        src={client.logo}
        alt={client.name}
        decoding="async"
        onError={() => setLogoFailed(true)}
        className="max-h-10 max-w-full object-contain opacity-70 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
      />
    )
  }

  return (
    <span aria-hidden="true" className="text-2xl font-normal tracking-tight text-gold-deep">
      {client.name.charAt(0)}
    </span>
  )
}

function ClientTile({ variant, client, since }: { variant: ClientMarqueeVariant; client: Client; since: string }) {
  const meta = clientMeta(client, since)

  if (variant === 'wordmark') {
    return (
      <li className="group flex min-h-24 w-[15rem] flex-col justify-center border-l border-line px-6">
        <span className="truncate text-xl tracking-tight transition-colors duration-300 group-hover:text-gold-deep md:text-2xl">
          {client.name}
        </span>
        <span className="mt-1 truncate text-[0.625rem] uppercase tracking-[0.18em] text-muted">{meta}</span>
      </li>
    )
  }

  if (variant === 'ledger') {
    return (
      <li className="group flex min-h-20 w-[19rem] items-center justify-between gap-6 border-l border-line px-5">
        <span className="truncate text-base font-medium tracking-tight transition-colors duration-300 group-hover:text-gold-deep">
          {client.name}
        </span>
        <span className="shrink-0 text-[0.625rem] uppercase tracking-[0.16em] text-muted tabular-nums">{meta}</span>
      </li>
    )
  }

  if (variant === 'stamp') {
    return (
      <li className="group flex min-h-36 w-[14rem] flex-col items-center justify-center gap-2 border-l border-line px-4 text-center transition-colors duration-300 hover:bg-paper">
        <span className="flex h-10 items-center justify-center">
          <ClientMarkLogo client={client} />
        </span>
        <span className="text-sm font-medium tracking-tight">{client.name}</span>
        <span className="text-[0.625rem] uppercase tracking-[0.14em] text-muted">{meta}</span>
      </li>
    )
  }

  return (
    <li className="group flex min-h-32 w-[17rem] items-center gap-4 border-l border-line px-5 py-5 transition-colors duration-300 hover:bg-paper">
      <span className="flex h-12 w-14 shrink-0 items-center justify-center border-r border-line pr-3">
        <ClientMarkLogo client={client} />
      </span>
      <span className="min-w-0">
        <span className="block truncate text-lg font-medium tracking-tight">{client.name}</span>
        <span className="mt-0.5 block truncate text-[0.6875rem] uppercase tracking-[0.14em] text-muted">{meta}</span>
      </span>
    </li>
  )
}

/** One marquee strip; variants differ in tile composition, never in content. */
export function ClientMarquee({
  variant,
  clients,
  since,
  className = '',
}: {
  variant: ClientMarqueeVariant
  clients: Client[]
  since: string
  className?: string
}) {
  return (
    <div className={className}>
      <ul className="sr-only">
        {clients.map((client) => (
          <li key={client.id}>
            {client.name} - {clientMeta(client, since)}
          </li>
        ))}
      </ul>

      <div aria-hidden="true">
        <Marquee speed={40} pauseOnHover gradient={false}>
          <ul className="flex shrink-0">
            {clients.map((client) => (
              <ClientTile key={client.id} variant={variant} client={client} since={since} />
            ))}
          </ul>
        </Marquee>
      </div>
    </div>
  )
}
