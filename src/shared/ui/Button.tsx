import type { ReactNode } from 'react'
import { Link } from 'react-router'

type Variant = 'primary' | 'secondary'

interface ButtonProps {
  to: string
  children: ReactNode
  variant?: Variant
  icon?: ReactNode
  className?: string
}

/** One button pair for the whole site: solid primary, outlined secondary. */
export function Button({ to, children, variant = 'primary', icon, className = '' }: ButtonProps) {
  const base = 'u-step inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-card)] px-6 py-3 text-sm font-medium md:text-base'
  const look = variant === 'primary'
    ? 'bg-ink text-paper hover:bg-gold-deep'
    : 'border border-line bg-paper text-ink hover:border-gold hover:bg-cream'

  return (
    <Link to={to} className={`${base} ${look} ${className}`}>
      <span>{children}</span>
      {icon}
    </Link>
  )
}
