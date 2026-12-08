import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { getInvestorTypeLabel, getInvestorsData } from '@/entities/investors'
import { Section } from '@/shared/ui/Section'

/**
 * Variant A, ledger. The original `Investor & Backer` layout, kept for the dev
 * comparison after the grid was chosen. Real records only; monogram fallback.
 */
export default function InvestorLedger({ id = 'investors' }: { id?: string } = {}) {
  const { t } = useTranslation('partners')
  const investors = getInvestorsData(t)

  return (
    <Section
      id={id}
      eyebrow={t('investors.badge')}
      title={`${t('investors.titlePre')} ${t('investors.titleHighlight')}`}
      lead={t('investors.subtitle')}
      tone="paper"
    >
      <ul className="border-t border-line">
        {investors.map((investor) => (
          <li key={investor.id} className="border-b border-line">
            <div className="grid gap-4 py-6 md:grid-cols-[3rem_1fr_auto] md:items-start md:gap-6">
              <span
                aria-hidden="true"
                className="flex h-12 w-12 items-center justify-center border border-gold/40 text-sm font-medium text-gold-deep"
              >
                {investor.initial}
              </span>

              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="text-xl tracking-tight md:text-2xl">{investor.name}</h3>
                  <span className="text-[0.625rem] uppercase tracking-[0.14em] text-gold-deep">
                    {getInvestorTypeLabel(investor.type, t)}
                  </span>
                </div>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-muted">{investor.tagline}</p>
                {investor.description && (
                  <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-muted md:text-base">
                    {investor.description}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-4 md:flex-col md:items-end">
                {investor.since && (
                  <span className="text-sm tabular-nums text-gold-deep">{investor.since}</span>
                )}
                {investor.website && (
                  <a
                    href={investor.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 text-sm text-muted hover:text-gold-deep"
                  >
                    {t('investors.ctaButton')}
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-col gap-4 border border-line bg-cream p-5 md:flex-row md:items-center md:justify-between md:p-6">
        <div>
          <p className="text-base tracking-tight md:text-lg">{t('investors.ctaTitle')}</p>
          <p className="mt-1 max-w-[60ch] text-sm leading-relaxed text-muted">{t('investors.ctaDesc')}</p>
        </div>
        <Link
          to="/contact"
          className="u-step inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-[var(--radius-card)] bg-ink px-6 py-3 text-sm font-medium text-paper hover:bg-gold-deep"
        >
          {t('investors.ctaButton')}
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </div>
    </Section>
  )
}
