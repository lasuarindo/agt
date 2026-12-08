import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { getInvestorTypeLabel } from '@/entities/investors'
import { Section } from '@/shared/ui/Section'
import { getInvestorContent, websiteLabel, type InvestorVariantProps } from './investor-content'

/**
 * Variant C, editorial spread. The first record gets the large plate; the rest
 * keep a compact list beside it. Every record stays fully readable, no tabs.
 */
export default function InvestorFeature({ id = 'investors' }: InvestorVariantProps) {
  const { t } = useTranslation('partners')
  const content = getInvestorContent(t)
  const [featured, ...rest] = content.investors

  if (!featured) return null

  return (
    <Section id={id} eyebrow={content.badge} title={content.title} lead={content.subtitle} tone="cream">
      <div className="grid gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
        <article className="border border-line bg-paper p-6 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <span
              aria-hidden="true"
              className="flex h-16 w-16 items-center justify-center border border-gold/40 bg-cream text-xl font-medium text-gold-deep"
            >
              {featured.initial}
            </span>
            <span className="text-right text-[0.625rem] font-medium uppercase tracking-[0.14em] text-muted">
              {getInvestorTypeLabel(featured.type, t)}
            </span>
          </div>

          <h3 className="mt-6 text-3xl tracking-tight md:text-4xl">{featured.name}</h3>
          <p className="mt-2 text-[0.625rem] uppercase tracking-[0.14em] text-gold-deep">
            {featured.tagline}
          </p>
          {featured.description && (
            <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">{featured.description}</p>
          )}

          <div className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-4">
            <span className="text-sm tabular-nums text-gold-deep">{featured.since}</span>
            {featured.website && (
              <a
                href={featured.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 text-sm text-muted transition-colors hover:text-gold-deep"
              >
                {websiteLabel(featured.website)}
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
            )}
          </div>
        </article>

        <ul className="border-t border-line">
          {rest.map((investor) => (
            <li key={investor.id} className="border-b border-line py-6">
              <div className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center border border-gold/40 bg-paper text-xs font-medium text-gold-deep"
                >
                  {investor.initial}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="text-lg tracking-tight md:text-xl">{investor.name}</h3>
                    <span className="text-[0.625rem] font-medium uppercase tracking-[0.14em] text-gold-deep">
                      {getInvestorTypeLabel(investor.type, t)}
                    </span>
                  </div>
                  <p className="mt-1 text-[0.625rem] uppercase tracking-[0.14em] text-muted">
                    {investor.tagline}
                  </p>
                  {investor.description && (
                    <p className="mt-2 text-sm leading-relaxed text-muted">{investor.description}</p>
                  )}

                  <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1">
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
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 flex flex-col gap-4 border border-line bg-paper p-5 md:flex-row md:items-center md:justify-between md:p-6">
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
