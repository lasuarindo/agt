import { ArrowRight, Sparkles, Tag } from 'lucide-react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { Section } from '@/shared/ui/Section'

export default function SolutionsSection() {
  const { t } = useTranslation('home')

  const services = [
    {
      to: '/services/hologram',
      icon: Sparkles,
      subtitle: t('servicesSection.svc1Subtitle'),
      title: t('servicesSection.svc1Title'),
      desc: t('servicesSection.svc1Desc'),
      industries: t('homeContent.svc1Industries'),
    },
    {
      to: '/services/tafeta',
      icon: Tag,
      subtitle: t('servicesSection.svc2Subtitle'),
      title: t('servicesSection.svc2Title'),
      desc: t('servicesSection.svc2Desc'),
      industries: t('homeContent.svc2Industries'),
    },
  ]

  return (
    <Section
      id="solutions"
      eyebrow={t('servicesSection.eyebrow')}
      index="01"
      title={`${t('servicesSection.titlePre')} ${t('servicesSection.titleHighlight')} ${t('servicesSection.titlePost')}`.trim()}
      lead={t('servicesSection.subtitle')}
    >
      <div className="grid gap-4 md:gap-6">
        {services.map(({ to, icon: Icon, subtitle, title, desc, industries }) => (
          <Link
            key={to}
            to={to}
            className="u-lift grid gap-4 rounded-[var(--radius-card)] border border-line bg-paper p-6 md:grid-cols-[3rem_1fr_auto] md:items-center md:p-8"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-cream text-gold-deep">
              <Icon aria-hidden="true" className="h-6 w-6" />
            </span>
            <span className="block">
              <span className="block text-xs font-medium uppercase tracking-[0.16em] text-gold-deep">{subtitle}</span>
              <span className="mt-1 block text-xl font-normal tracking-tight md:text-2xl">{title}</span>
              <span className="mt-2 block max-w-[60ch] leading-relaxed text-muted">{desc}</span>
              <span className="mt-3 block text-xs font-medium uppercase tracking-[0.12em] text-gold-deep">
                {industries}
              </span>
            </span>
            <span className="u-underline inline-flex items-center gap-2 text-sm font-medium text-gold-deep">
              {t('servicesSection.viewDetail')}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </span>
          </Link>
        ))}
      </div>
    </Section>
  )
}
