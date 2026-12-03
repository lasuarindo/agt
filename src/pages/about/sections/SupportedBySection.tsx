import { Handshake } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { getInvestorsData } from '@/entities/investors'
import { getInvestorIcon } from '@/shared/ui/investors-icons'
import { getSupportersData } from '@/entities/supporters'
import { getSupporterIcon } from '@/shared/ui/supporters-icons'
import { Section } from '@/shared/ui/Section'

/**
 * `/about` section 08 `supported-by` (cream). One idea: supported by.
 * Own section. Supporters (`getSupportersData`) + investors/backers
 * (`getInvestorsData`, `overview:investors`) + `overview:supporters`.
 * `getSupporterIcon`/`getInvestorIcon`; no images; nothing invented.
 */
export default function SupportedBySection() {
  const { t } = useTranslation(['overview', 'data/supporters', 'data/investors'])
  const supporters = getSupportersData(t)
  const investors = getInvestorsData(t)

  return (
    <Section
      id="supported-by"
      index="08"
      eyebrow={t('overview:supporters.eyebrow')}
      title={t('overview:supporters.title')}
      lead={t('overview:investors.descWith')}
      tone="cream"
      screens={2}
    >
      <div className="mb-4 flex items-center gap-3">
        <Handshake aria-hidden="true" className="h-4 w-4 text-gold-deep" />
        <span className="text-xs font-medium uppercase tracking-[0.18em] text-gold-deep">{t('overview:supporters.eyebrow')}</span>
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
      </div>

      <ul className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 md:gap-4">
        {supporters.map((supporter) => {
          const Icon = getSupporterIcon(supporter.category)
          return (
            <li key={supporter.id} className="u-lift flex items-start gap-3 rounded-[var(--radius-card)] border border-line bg-paper p-4">
              <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line bg-cream text-gold-deep">
                <Icon className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-medium tracking-tight text-ink">{supporter.name}</span>
                <span className="mt-0.5 block text-xs font-medium uppercase tracking-[0.12em] text-gold-deep">{supporter.tagline}</span>
                {supporter.description && <span className="mt-1 block text-xs leading-relaxed text-muted">{supporter.description}</span>}
              </span>
            </li>
          )
        })}
      </ul>

      <div className="mt-8 md:mt-10">
        <div className="mb-4 flex items-center gap-3">
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-gold-deep">{t('overview:investors.badge')}</span>
          <span aria-hidden="true" className="h-px flex-1 bg-line" />
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 md:gap-4">
          {investors.map((investor) => {
            const Icon = getInvestorIcon(investor.type)
            return (
              <li key={investor.id} className="u-lift flex items-start gap-3 rounded-[var(--radius-card)] border border-line bg-paper p-4">
                <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line bg-cream text-gold-deep">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-medium tracking-tight text-ink">{investor.name}</span>
                  <span className="mt-0.5 block text-xs font-medium uppercase tracking-[0.12em] text-gold-deep">{investor.tagline}</span>
                  {investor.description && <span className="mt-1 block text-xs leading-relaxed text-muted">{investor.description}</span>}
                </span>
              </li>
            )
          })}
        </ul>
      </div>
    </Section>
  )
}
