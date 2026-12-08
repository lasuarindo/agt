import type { ReactNode } from 'react'
import { ExternalLink } from 'lucide-react'

type ContactInfoCardProps = {
  href: string
  icon: ReactNode
  title: string
  desc: string
  value: string
  valueClassName?: string
  cta: string
}

const DEFAULT_VALUE_CLASS = 'mt-5 block break-all text-lg tracking-tight text-ink md:text-xl'

/** One contact channel: what it is for, the real value, and one action. */
export default function ContactInfoCard({
  href,
  icon,
  title,
  desc,
  value,
  valueClassName = DEFAULT_VALUE_CLASS,
  cta,
}: ContactInfoCardProps) {
  return (
    <a
      href={href}
      className="group flex min-h-11 flex-col border border-line bg-paper p-6 transition-colors duration-200 hover:bg-cream md:p-8"
    >
      <span className="inline-flex h-10 w-10 items-center justify-center border border-line bg-cream text-gold-deep">
        {icon}
      </span>

      <span className="mt-5 block text-xs font-medium uppercase tracking-[0.16em] text-gold-deep">
        {title}
      </span>
      <span className="mt-2 block max-w-[42ch] text-sm leading-relaxed text-muted">{desc}</span>

      <span className={valueClassName}>{value}</span>

      <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium text-gold-deep">
        {cta}
        <ExternalLink
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </span>
    </a>
  )
}
