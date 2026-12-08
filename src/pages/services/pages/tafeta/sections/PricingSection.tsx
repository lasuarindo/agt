import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { ArrowRight, Check, Minus, Palette, Shirt, Smartphone, type LucideIcon } from 'lucide-react'
import { Section } from '@/shared/ui/Section'
import type { ServiceData } from '@/pages/services/pages/tafeta/types'

interface Pkg {
  name: string
  description: string
  price: string
  priceNote: string
  popular: boolean
  features: { text: string; included: boolean }[]
  cta: string
  highlight: string
}

interface Addon {
  title: string
  description: string
  price: string
  icon: string
}

const ADDON_ICONS: Record<string, LucideIcon> = { Palette, Shirt, Smartphone }

/**
 * Packages as three editorial panels. No gradient header, no lifted card: the
 * popular package is marked by a gold rule and a label. Prices stay "Custom".
 */
export default function PricingSection({ data }: { data: ServiceData }) {
  const { t } = useTranslation('tafeta')
  const { pricing } = data
  const addons = pricing.addons as Addon[]

  return (
    <Section
      id="pricing"
      eyebrow={t('ui.pricingBadge')}
      title={pricing.title}
      lead={pricing.description}
      tone="cream"
    >
      <div className="grid gap-4 md:grid-cols-3">
        {(pricing.packages as Pkg[]).map((pkg) => (
          <article
            key={pkg.name}
            className={`flex flex-col border bg-paper ${pkg.popular ? 'border-gold-deep' : 'border-line'}`}
          >
            <div className={`border-b border-line p-5 md:p-6 ${pkg.popular ? 'bg-cream' : ''}`}>
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="text-xl tracking-tight md:text-2xl">{pkg.name}</h3>
                <span className="text-[0.625rem] font-medium uppercase tracking-[0.14em] text-gold-deep">
                  {pkg.highlight}
                </span>
              </div>
              <p className="mt-2 min-h-10 text-sm leading-relaxed text-muted">{pkg.description}</p>

              <div className="mt-5 flex items-baseline gap-2 border-t border-line pt-4">
                <span className="text-3xl font-normal tracking-tight tabular-nums">{pkg.price}</span>
                <span className="text-xs text-muted">{pkg.priceNote}</span>
              </div>

              <Link
                to="/contact"
                className={`u-step mt-4 flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-card)] px-4 py-3 text-sm font-medium ${
                  pkg.popular
                    ? 'bg-ink text-paper hover:bg-gold-deep'
                    : 'border border-line text-ink hover:border-gold hover:bg-cream'
                }`}
              >
                {pkg.cta}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>

            <div className="p-5 md:p-6">
              <p className="text-[0.625rem] font-medium uppercase tracking-[0.16em] text-gold-deep">
                {t('ui.whatYouGet')}
              </p>
              <ul className="mt-3 space-y-2">
                {pkg.features.map((feature) => (
                  <li
                    key={feature.text}
                    className={`flex items-start gap-2 text-sm ${feature.included ? 'text-ink' : 'text-muted'}`}
                  >
                    {feature.included ? (
                      <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
                    ) : (
                      <Minus aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-muted" />
                    )}
                    <span className={feature.included ? '' : 'line-through decoration-line'}>
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      {addons.length > 0 && (
        <div className="mt-10">
          <h3 className="text-lg tracking-tight md:text-xl">{t('ui.addonsTitle')}</h3>
          <p className="mt-1 text-sm text-muted">{t('ui.addonsSubtitle')}</p>
          <ul className="mt-4 grid gap-px border border-line bg-line md:grid-cols-2">
            {addons.map((addon) => {
              const Icon = ADDON_ICONS[addon.icon] ?? Palette
              return (
                <li key={addon.title} className="flex items-start gap-3 bg-paper p-4">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-line bg-cream text-gold-deep">
                    <Icon aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium tracking-tight">{addon.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">{addon.description}</p>
                    <p className="mt-1 text-xs font-medium text-gold-deep">{addon.price}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      )}

      <p className="mt-6 text-xs leading-relaxed text-muted">
        {t('ui.notePrefix')} {pricing.note}
      </p>
    </Section>
  )
}
