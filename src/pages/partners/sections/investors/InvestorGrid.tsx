import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { getInvestorTypeLabel } from '@/entities/investors'
import { Section } from '@/shared/ui/Section'
import { getInvestorContent, websiteLabel, type InvestorVariantProps } from './investor-content'

/**
 * Variant B, grid. Each backer gets an equal hairline cell with the full record;
 * the CTA closes the wall. Square surfaces, monogram fallback, no carousel.
 */
export default function InvestorGrid({ id = 'investors' }: InvestorVariantProps) {
  const { t } = useTranslation('partners')
  const content = getInvestorContent(t)

  return (
    <Section id={id} eyebrow={content.badge} title={content.title} lead={content.subtitle} tone="paper">
      <ul className="grid gap-px border border-line bg-line md:grid-cols-2">
        {content.investors.map((investor) => (
          <li key={investor.id} className="flex flex-col bg-paper p-5 md:p-6">
            <div className="flex items-start justify-between gap-4">
              <span
                aria-hidden="true"
                className="flex h-12 w-12 items-center justify-center border border-gold/40 bg-cream text-sm font-medium text-gold-deep"
              >
                {investor.initial}
              </span>
              <span className="text-right text-[0.625rem] font-medium uppercase tracking-[0.14em] text-muted">
                {getInvestorTypeLabel(investor.type, t)}
              </span>
            </div>

            <h3 className="mt-5 text-xl tracking-tight md:text-2xl">{investor.name}</h3>
            <p className="mt-1 text-[0.625rem] uppercase tracking-[0.14em] text-gold-deep">
              {investor.tagline}
            </p>
            {investor.description && (
              <p className="mt-3 text-sm leading-relaxed text-muted">{investor.description}</p>
            )}

            <div className="mt-auto flex items-center justify-between gap-4 border-t border-line pt-3">
              <span className="text-xs tabular-nums text-gold-deep">{investor.since}</span>
              {investor.website && (
                <a
                  href={investor.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 text-xs text-muted transition-colors hover:text-gold-deep"
                >
                  {websiteLabel(investor.website)}
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-col gap-4 border border-line bg-cream p-5 md:flex-row md:items-center md:justify-between md:p-6">
        <div>
          <p className="text-base tracking-tight md:text-lg">{content.ctaTitle}</p>
          <p className="mt-1 max-w-[60ch] text-sm leading-relaxed text-muted">{content.ctaDesc}</p>
        </div>
        <Link
          to="/contact"
          className="u-step inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-[var(--radius-card)] bg-ink px-6 py-3 text-sm font-medium text-paper hover:bg-gold-deep"
        >
          {content.ctaButton}
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </div>
    </Section>
  )
}
