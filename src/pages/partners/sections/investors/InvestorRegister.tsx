import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { getInvestorTypeLabel } from '@/entities/investors'
import { Section } from '@/shared/ui/Section'
import { getInvestorContent, websiteLabel, type InvestorVariantProps } from './investor-content'

/**
 * Variant F, register. One dense row per backer with aligned columns: mark,
 * name and note, type, since, site. No cards, no repeated blocks.
 */
export default function InvestorRegister({ id = 'investors' }: InvestorVariantProps) {
  const { t } = useTranslation('partners')
  const content = getInvestorContent(t)

  return (
    <Section id={id} eyebrow={content.badge} title={content.title} lead={content.subtitle} tone="paper">
      <div className="border-t border-line">
        {content.investors.map((investor) => (
          <article
            key={investor.id}
            className="grid gap-3 border-b border-line py-5 md:grid-cols-[2.5rem_1fr_9rem_7rem_8rem] md:items-baseline md:gap-6"
          >
            <span
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center border border-gold/40 bg-cream text-[0.625rem] font-medium text-gold-deep"
            >
              {investor.initial}
            </span>

            <div className="min-w-0">
              <h3 className="text-lg tracking-tight md:text-xl">{investor.name}</h3>
              <p className="mt-0.5 text-[0.625rem] uppercase tracking-[0.14em] text-muted">
                {investor.tagline}
              </p>
              {investor.description && (
                <p className="mt-1.5 max-w-[62ch] text-sm leading-relaxed text-muted">
                  {investor.description}
                </p>
              )}
            </div>

            <span className="text-[0.625rem] font-medium uppercase tracking-[0.14em] text-gold-deep">
              {getInvestorTypeLabel(investor.type, t)}
            </span>

            <span className="text-sm tabular-nums text-muted">{investor.since}</span>

            {investor.website ? (
              <a
                href={investor.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 text-xs text-gold-deep hover:text-ink"
              >
                {websiteLabel(investor.website)}
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            ) : (
              <span aria-hidden="true" />
            )}
          </article>
        ))}
      </div>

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
