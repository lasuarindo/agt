import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'

/**
 * Shared CTA row for the service detail blocks. One action, verb + object,
 * carried by the arrow; no motion beyond the hover step.
 */
export default function ServiceCtaCard({
  to,
  title,
  desc,
}: {
  to: string
  title: string
  desc: string
}) {
  return (
    <Link
      to={to}
      className="group flex min-h-11 items-center gap-4 border border-line bg-paper p-5 transition-colors duration-200 hover:bg-cream md:p-6"
    >
      <span className="min-w-0 flex-1">
        <span className="block text-base font-medium tracking-tight md:text-lg">{title}</span>
        <span className="mt-1 block text-sm leading-relaxed text-muted">{desc}</span>
      </span>
      <span
        aria-hidden="true"
        className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-line bg-cream text-gold-deep transition-transform duration-300 group-hover:translate-x-1"
      >
        <ArrowRight className="h-4 w-4" />
      </span>
    </Link>
  )
}
