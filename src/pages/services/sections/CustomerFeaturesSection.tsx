import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import {
  Bell,
  Heart,
  Lightbulb,
  MapPin,
  Megaphone,
  ShieldCheck,
  TrendingUp,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { Section } from '@/shared/ui/Section'

const FEATURE_ICONS: LucideIcon[] = [Users, Megaphone, Heart, MapPin, ShieldCheck, Bell, Lightbulb, TrendingUp]

/**
 * What a client gets, on the dark band: eight features in one hairline grid and
 * the ROI promise with one action. Labels come from `customerFeatures`.
 */
export default function CustomerFeaturesSection() {
  const { t } = useTranslation('services')
  const features = t('customerFeatures.features', { returnObjects: true }) as { title: string; desc: string }[]

  return (
    <Section
      id="customer-features"
      eyebrow={t('customerFeatures.eyebrow')}
      title={`${t('customerFeatures.titlePre')} ${t('customerFeatures.titleHighlight')}`}
      lead={t('customerFeatures.subtitle')}
      tone="ink-soft"
    >
      <ul className="grid gap-px border border-sand/30 bg-sand/30 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature, index) => {
          const Icon = FEATURE_ICONS[index] ?? ShieldCheck
          return (
            <li key={feature.title} className="flex flex-col bg-ink-soft p-5">
              <Icon aria-hidden="true" className="h-5 w-5 text-sand" />
              <h3 className="mt-4 text-base tracking-tight text-paper">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-paper/70">{feature.desc}</p>
            </li>
          )
        })}
      </ul>

      <div className="mt-8 flex flex-col gap-4 border-t border-sand/30 pt-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-lg tracking-tight text-paper md:text-xl">{t('customerFeatures.roiTitle')}</p>
          <p className="mt-1 max-w-[62ch] text-sm leading-relaxed text-paper/70">
            {t('customerFeatures.roiDesc')}
          </p>
        </div>
        <Link
          to="/contact"
          className="u-step inline-flex min-h-12 shrink-0 items-center justify-center rounded-[var(--radius-card)] border border-paper/30 px-6 py-3 text-sm font-medium text-paper hover:border-gold hover:bg-paper/5"
        >
          {t('customerFeatures.roiCta')}
        </Link>
      </div>
    </Section>
  )
}
