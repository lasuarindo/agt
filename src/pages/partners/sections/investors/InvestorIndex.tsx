import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { getInvestorTypeLabel } from '@/entities/investors'
import { Section } from '@/shared/ui/Section'
import { getInvestorContent, websiteLabel, type InvestorVariantProps } from './investor-content'

/**
 * Variant D, dark index. The backer marks sit on the ink ground as one ledger;
 * the CTA closes on the same band. Sand carries the marks, paper the text.
 */
export default function InvestorIndex({ id = 'investors' }: InvestorVariantProps) {
  const { t } = useTranslation('partners')
  const content = getInvestorContent(t)

  return (
    <Section id={id} eyebrow={content.badge} title={content.title} lead={content.subtitle} tone="ink-soft">
      <ul className="border-t border-sand/30">
        {content.investors.map((investor) => (
          <li
            key={investor.id}
            className="grid gap-4 border-b border-sand/30 py-6 md:grid-cols-[3rem_1fr_11rem] md:items-start md:gap-6"
          >
            <span
              aria-hidden="true"
              className="flex h-12 w-12 items-center justify-center border border-sand/40 text-sm font-medium text-sand"
            >
              {investor.initial}
            </span>

            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="text-xl tracking-tight text-paper md:text-2xl">{investor.name}</h3>
                <span className="text-[0.625rem] font-medium uppercase tracking-[0.14em] text-sand/80">
                  {getInvestorTypeLabel(investor.type, t)}
                </span>
              </div>
              <p className="mt-1 text-[0.625rem] uppercase tracking-[0.14em] text-paper/60">
                {investor.tagline}
              </p>
              {investor.description && (
                <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-paper/70">
                  {investor.description}
                </p>
              )}
            </div>

            <div className="flex items-center gap-4 md:flex-col md:items-end md:gap-1">
              <span className="text-sm tabular-nums text-sand">{investor.since}</span>
              {investor.website && (
                <a
                  href={investor.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 text-xs text-sand transition-colors hover:text-paper"
                >
                  {websiteLabel(investor.website)}
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-col gap-4 border-t border-sand/30 pt-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-base tracking-tight text-paper md:text-lg">{content.ctaTitle}</p>
          <p className="mt-1 max-w-[60ch] text-sm leading-relaxed text-paper/70">{content.ctaDesc}</p>
        </div>
        <Link
          to="/contact"
          className="u-step inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-[var(--radius-card)] border border-paper/30 px-6 py-3 text-sm font-medium text-paper hover:border-gold hover:bg-paper/5"
        >
          {content.ctaButton}
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </div>
    </Section>
  )
}
