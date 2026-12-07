import { ArrowRight, Sparkles, Tag } from 'lucide-react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { Section } from '@/shared/ui/Section'
import { Reveal } from '@/shared/ui/Reveal'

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
      title={`${t('servicesSection.titlePre')} ${t('servicesSection.titleHighlight')} ${t('servicesSection.titlePost')}`.trim()}
      lead={t('servicesSection.subtitle')}
    >
      <div className="grid gap-4 md:gap-6">
        {services.map(({ to, icon: Icon, subtitle, title, desc, industries }, position) => (
          <Reveal key={to} delay={position * 0.08}>
            <Link
              to={to}
              className="group relative grid gap-5 overflow-hidden rounded-[var(--radius-card)] border border-line bg-paper p-6 transition-colors duration-300 hover:bg-cream focus-visible:bg-cream md:grid-cols-[4.5rem_1fr_auto] md:items-center md:p-8"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 h-12 w-12 border-l border-t border-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-0 right-0 h-12 w-12 border-b border-r border-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
              />

              <span className="flex h-12 w-12 items-center justify-center bg-cream text-gold-deep md:mt-4">
                <Icon aria-hidden="true" className="h-6 w-6" />
              </span>

              <span className="block min-w-0">
                <span className="block text-xs font-medium uppercase tracking-[0.16em] text-gold-deep">{subtitle}</span>
                <span className="mt-1 block text-xl font-normal tracking-tight md:text-2xl">{title}</span>
                <span className="mt-2 block max-w-[60ch] leading-relaxed text-muted">{desc}</span>
                <span className="mt-3 block text-xs font-medium uppercase tracking-[0.12em] text-gold-deep">
                  {industries}
                </span>
              </span>

              <span className="u-underline inline-flex items-center gap-2 text-sm font-medium text-gold-deep">
                {t('servicesSection.viewDetail')}
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
