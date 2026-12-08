import { useTranslation } from 'react-i18next'
import { Database, QrCode, ShieldAlert, Sparkles, CheckCircle2, type LucideIcon } from 'lucide-react'
import ServiceCtaCard from '@/pages/services/components/ServiceCtaCard'
import { Section } from '@/shared/ui/Section'

const FEATURE_ICONS: LucideIcon[] = [Sparkles, QrCode, ShieldAlert, Database]

/**
 * Hologram service block on `/services`: the physical+digital feature set, the
 * verification fields and the stated benefits. Every list maps from `hologram`.
 */
export default function HologramDetail() {
  const { t } = useTranslation('services')
  const features = t('hologram.features', { returnObjects: true }) as { title: string; desc: string }[]
  const benefits = t('hologram.benefits', { returnObjects: true }) as string[]

  return (
    <Section
      id="hologram"
      eyebrow={t('hologram.badge')}
      title={
        <>
          {t('hologram.titlePre')}{' '}
          <span className="text-gold-deep">{t('hologram.titleHighlight')}</span>
        </>
      }
      lead={t('hologram.desc')}
      tone="cream"
    >
      <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
        {/* Feature ledger */}
        <ol className="border-t border-line">
          {features.map((feature, index) => {
            const Icon = FEATURE_ICONS[index] ?? Sparkles
            return (
              <li key={feature.title} className="grid gap-3 border-b border-line py-5 sm:grid-cols-[2.5rem_1fr] sm:gap-5">
                <span className="inline-flex h-9 w-9 items-center justify-center border border-line bg-paper text-gold-deep">
                  <Icon aria-hidden="true" className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-base tracking-tight md:text-lg">{feature.title}</h3>
                  <p className="mt-1.5 max-w-[62ch] text-sm leading-relaxed text-muted">{feature.desc}</p>
                </div>
              </li>
            )
          })}
        </ol>

        {/* Specimen + benefits + CTA */}
        <div className="space-y-4">
          <div className="border border-line bg-ink-soft p-5 text-paper md:p-6">
            <p className="text-[0.625rem] font-medium uppercase tracking-[0.16em] text-sand">
              {t('hologram.exampleVerification')}
            </p>
            <dl className="mt-4 space-y-3">
              <div className="flex items-baseline justify-between gap-4 border-b border-sand/30 pb-3">
                <dt className="text-xs uppercase tracking-[0.14em] text-paper/70">
                  {t('hologram.verifiedProduct')}
                </dt>
                <dd className="text-sm text-paper">{t('hologram.productName')}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-xs uppercase tracking-[0.14em] text-paper/70">
                  {t('hologram.statusLabel')}
                </dt>
                <dd className="inline-flex items-center gap-2 text-sm tabular-nums text-sand">
                  <CheckCircle2 aria-hidden="true" className="h-4 w-4" />
                  {t('hologram.original')}
                </dd>
              </div>
            </dl>
          </div>

          <div className="border border-line bg-paper p-5 md:p-6">
            <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-gold-deep">
              {t('hologram.benefitsTitle')}
            </h3>
            <ul className="mt-4 space-y-2">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2 text-sm leading-relaxed text-muted">
                  <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          <ServiceCtaCard
            to="/services/hologram"
            title={t('hologram.ctaTitle')}
            desc={t('hologram.ctaDesc')}
          />
        </div>
      </div>
    </Section>
  )
}
