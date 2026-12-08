import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { getInvestorTypeLabel } from '@/entities/investors'
import { Section } from '@/shared/ui/Section'
import { getInvestorContent, websiteLabel, type InvestorVariantProps } from './investor-content'

/**
 * Variant G, split with an index. All records stay in a single readable column;
 * the sticky aside is navigation plus the one action, not a second copy.
 */
export default function InvestorSplitIndex({ id = 'investors' }: InvestorVariantProps) {
  const { t } = useTranslation('partners')
  const content = getInvestorContent(t)

  return (
    <Section id={id} eyebrow={content.badge} title={content.title} lead={content.subtitle} tone="paper">
      <div className="grid gap-10 lg:grid-cols-[1fr_17rem] lg:gap-16">
        <div className="border-t border-line">
          {content.investors.map((investor) => (
            <article
              key={investor.id}
              id={`${id}-${investor.id}`}
              className="scroll-mt-24 border-b border-line py-6"
            >
              <div className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center border border-gold/40 bg-cream text-xs font-medium text-gold-deep"
                >
                  {investor.initial}
                </span>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="text-xl tracking-tight md:text-2xl">{investor.name}</h3>
                    <span className="text-[0.625rem] font-medium uppercase tracking-[0.14em] text-gold-deep">
                      {getInvestorTypeLabel(investor.type, t)}
                    </span>
                  </div>
                  <p className="mt-1 text-[0.625rem] uppercase tracking-[0.14em] text-muted">
                    {investor.tagline}
                  </p>
                  {investor.description && (
                    <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-muted">
                      {investor.description}
                    </p>
                  )}

                  <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1">
                    <span className="text-sm tabular-nums text-gold-deep">{investor.since}</span>
                    {investor.website && (
                      <a
                        href={investor.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-1.5 text-xs text-muted hover:text-gold-deep"
                      >
                        {websiteLabel(investor.website)}
                        <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <aside className="self-start border border-line bg-cream p-5 lg:sticky lg:top-20">
          <p className="text-[0.625rem] font-medium uppercase tracking-[0.16em] text-gold-deep">
            {content.badge}
          </p>

          <ul className="mt-3 border-t border-line">
            {content.investors.map((investor) => (
              <li key={investor.id}>
                <a
                  href={`#${id}-${investor.id}`}
                  className="flex min-h-11 items-center justify-between gap-3 border-b border-line text-sm transition-colors hover:text-gold-deep"
                >
                  <span className="truncate">{investor.name}</span>
                  <span className="shrink-0 text-xs tabular-nums text-muted">{investor.since}</span>
                </a>
              </li>
            ))}
          </ul>

          <p className="mt-6 text-sm leading-relaxed text-muted">{content.ctaDesc}</p>
          <Link
            to="/contact"
            className="u-step mt-3 inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-card)] bg-ink px-6 py-3 text-sm font-medium text-paper hover:bg-gold-deep"
          >
            {content.ctaButton}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </aside>
      </div>
    </Section>
  )
}
