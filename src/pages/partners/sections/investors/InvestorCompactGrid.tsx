import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { getInvestorTypeLabel } from '@/entities/investors'
import { Section } from '@/shared/ui/Section'
import { getInvestorContent, websiteLabel, type InvestorVariantProps } from './investor-content'

/**
 * Variant H, compact grid. Three tight columns, small marks and small type; the
 * full record stays readable, and the CTA is one slim line instead of a panel.
 */
export default function InvestorCompactGrid({ id = 'investors' }: InvestorVariantProps) {
  const { t } = useTranslation('partners')
  const content = getInvestorContent(t)

  return (
    <Section id={id} eyebrow={content.badge} title={content.title} lead={content.subtitle} tone="cream">
      <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {content.investors.map((investor) => (
          <li key={investor.id} className="flex flex-col bg-paper p-4">
            <div className="flex items-center justify-between gap-3">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center border border-gold/40 bg-cream text-xs font-medium text-gold-deep"
              >
                {investor.initial}
              </span>
              <span className="text-[0.625rem] tabular-nums tracking-[0.12em] text-muted">
                {investor.since}
              </span>
            </div>

            <h3 className="mt-3 truncate text-sm font-medium tracking-tight">{investor.name}</h3>
            <p className="mt-0.5 text-[0.5625rem] font-medium uppercase tracking-[0.14em] text-gold-deep">
              {getInvestorTypeLabel(investor.type, t)}
            </p>
            {investor.description && (
              <p className="mt-2 text-xs leading-relaxed text-muted">{investor.description}</p>
            )}

            {investor.website && (
              <a
                href={investor.website}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex min-h-11 items-end gap-1 pt-2 text-[0.625rem] text-gold-deep hover:text-ink"
              >
                {websiteLabel(investor.website)}
                <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
              </a>
            )}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
        <p className="text-sm tracking-tight">{content.ctaTitle}</p>
        <Link
          to="/contact"
          className="u-step inline-flex min-h-11 items-center gap-2 text-sm font-medium text-gold-deep hover:text-ink"
        >
          {content.ctaButton}
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </div>
    </Section>
  )
}
