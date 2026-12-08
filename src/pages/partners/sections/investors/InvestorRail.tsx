import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { getInvestorTypeLabel } from '@/entities/investors'
import { Section } from '@/shared/ui/Section'
import { getInvestorContent, websiteLabel, type InvestorVariantProps } from './investor-content'

/**
 * Variant E, rail. Investor records hang from one hairline with diamond nodes,
 * the since year leading each row. Mirrors the process rail on Services.
 */
export default function InvestorRail({ id = 'investors' }: InvestorVariantProps) {
  const { t } = useTranslation('partners')
  const content = getInvestorContent(t)

  return (
    <Section id={id} eyebrow={content.badge} title={content.title} lead={content.subtitle} tone="cream">
      <div className="grid gap-10 lg:grid-cols-[1fr_18rem] lg:gap-16">
        <ol className="border-l border-line pl-6 md:pl-10">
          {content.investors.map((investor) => (
            <li key={investor.id} className="relative pb-10 last:pb-0">
              <span
                aria-hidden="true"
                className="absolute top-2 h-2 w-2 rotate-45 border border-gold bg-cream -left-[calc(1.5rem+4px)] md:-left-[calc(2.5rem+4px)]"
              />

              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <span className="text-sm font-medium tabular-nums tracking-[0.14em] text-gold-deep">
                  {investor.since}
                </span>
                <span className="text-[0.625rem] font-medium uppercase tracking-[0.14em] text-muted">
                  {getInvestorTypeLabel(investor.type, t)}
                </span>
              </div>

              <h3 className="mt-1 text-xl tracking-tight md:text-2xl">{investor.name}</h3>
              <p className="mt-1 text-[0.625rem] uppercase tracking-[0.14em] text-gold-deep">
                {investor.tagline}
              </p>
              {investor.description && (
                <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-muted">
                  {investor.description}
                </p>
              )}
              {investor.website && (
                <a
                  href={investor.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex min-h-11 items-center gap-1.5 text-xs text-gold-deep hover:text-ink"
                >
                  {websiteLabel(investor.website)}
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                </a>
              )}
            </li>
          ))}
        </ol>

        <aside className="self-start border-t border-line pt-4 lg:sticky lg:top-20">
          <p className="text-[0.625rem] font-medium uppercase tracking-[0.16em] text-gold-deep">
            {content.ctaTitle}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted">{content.ctaDesc}</p>
          <Link
            to="/contact"
            className="u-step mt-4 inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-card)] bg-ink px-6 py-3 text-sm font-medium text-paper hover:bg-gold-deep"
          >
            {content.ctaButton}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </aside>
      </div>
    </Section>
  )
}
