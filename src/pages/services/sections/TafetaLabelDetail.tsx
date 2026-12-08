import { useTranslation } from 'react-i18next'
import { Layers, Lightbulb, QrCode, Tag, Target, type LucideIcon } from 'lucide-react'
import ServiceCtaCard from '@/pages/services/components/ServiceCtaCard'
import { Section } from '@/shared/ui/Section'

const FEATURE_ICONS: LucideIcon[] = [Tag, QrCode, Layers, Target]

/**
 * Tafeta label block on `/services`. The spec ledger is the real i18n data; the
 * material/printing/size/integration rows are not retyped in JSX.
 */
export default function TafetaLabelDetail() {
  const { t } = useTranslation('services')
  const features = t('tafeta.features', { returnObjects: true }) as { title: string; desc: string }[]
  const specs = [
    { label: t('tafeta.specMaterial'), value: t('tafeta.specMaterialValue') },
    { label: t('tafeta.specPrinting'), value: t('tafeta.specPrintingValue') },
    { label: t('tafeta.specSize'), value: t('tafeta.specSizeValue') },
    { label: t('tafeta.specIntegration'), value: t('tafeta.specIntegrationValue') },
  ]

  return (
    <Section
      id="tafeta"
      eyebrow={t('tafeta.badge')}
      title={
        <>
          {t('tafeta.titlePre')}{' '}
          <span className="text-gold-deep">{t('tafeta.titleHighlight')}</span>
        </>
      }
      lead={t('tafeta.desc')}
      tone="paper"
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
        {/* Spec ledger */}
        <div className="space-y-4">
          <div className="border border-line bg-cream p-5 md:p-6">
            <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
              <span className="text-[0.625rem] font-medium uppercase tracking-[0.16em] text-gold-deep">
                {t('tafeta.specTitle')}
              </span>
              <span className="text-sm tracking-tight">{t('tafeta.specName')}</span>
            </div>
            <dl className="mt-2">
              {specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-baseline justify-between gap-4 border-b border-line/70 py-2.5 last:border-0"
                >
                  <dt className="text-xs text-muted">{spec.label}</dt>
                  <dd className="text-right text-sm font-medium">{spec.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 border-t border-line pt-3 text-[0.625rem] uppercase tracking-[0.14em] text-gold-deep">
              {t('tafeta.customDesign')}
            </p>
          </div>

          <div className="border border-line bg-paper p-5 md:p-6">
            <div className="flex items-center gap-2 text-gold-deep">
              <Lightbulb aria-hidden="true" className="h-4 w-4" />
              <h3 className="text-xs font-medium uppercase tracking-[0.16em]">{t('tafeta.whyTitle')}</h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">{t('tafeta.whyDesc')}</p>
          </div>

          <ServiceCtaCard
            to="/services/tafeta"
            title={t('tafeta.ctaTitle')}
            desc={t('tafeta.ctaDesc')}
          />
        </div>

        {/* Feature ledger */}
        <ol className="border-t border-line">
          {features.map((feature, index) => {
            const Icon = FEATURE_ICONS[index] ?? Tag
            return (
              <li key={feature.title} className="grid gap-3 border-b border-line py-5 sm:grid-cols-[2.5rem_1fr] sm:gap-5">
                <span className="inline-flex h-9 w-9 items-center justify-center border border-line bg-cream text-gold-deep">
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
      </div>
    </Section>
  )
}
