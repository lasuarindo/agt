import { useTranslation } from 'react-i18next'
import { ArrowRight } from 'lucide-react'
import { Section } from '@/shared/ui/Section'

interface OverviewItem {
  title: string
  subtitle: string
  desc: string
}

/**
 * The two marking services as linked rows. The route/anchor map is code; every
 * label and description comes from `overview`.
 */
const SERVICES = [
  { id: 'hologram', anchor: '#hologram' },
  { id: 'tafeta', anchor: '#tafeta' },
]

export default function ServicesOverview() {
  const { t } = useTranslation('services')
  const items: OverviewItem[] = [
    {
      title: t('overview.hologramTitle'),
      subtitle: t('overview.hologramSubtitle'),
      desc: t('overview.hologramDesc'),
    },
    {
      title: t('overview.tafetaTitle'),
      subtitle: t('overview.tafetaSubtitle'),
      desc: t('overview.tafetaDesc'),
    },
  ]

  return (
    <Section
      id="overview"
      eyebrow={t('overview.eyebrow')}
      title={`${t('overview.titlePre')} ${t('overview.titleHighlight')} ${t('overview.titlePost')}`.trim()}
      lead={t('overview.subtitle')}
      tone="paper"
    >
      <ul className="border-t border-line">
        {items.map((item, index) => (
          <li key={item.title} className="border-b border-line">
            <a
              href={SERVICES[index]?.anchor}
              className="group grid gap-4 py-6 md:grid-cols-[4rem_1fr_auto] md:items-baseline md:gap-6 md:py-8"
            >
              <span className="text-xs font-medium tabular-nums tracking-[0.18em] text-gold-deep">
                0{index + 1}
              </span>
              <span className="min-w-0">
                <span className="block text-[0.625rem] font-medium uppercase tracking-[0.16em] text-muted">
                  {item.subtitle}
                </span>
                <span className="mt-1 block text-2xl tracking-tight transition-colors group-hover:text-gold-deep md:text-3xl">
                  {item.title}
                </span>
                <span className="mt-3 block max-w-[62ch] text-sm leading-relaxed text-muted md:text-base">
                  {item.desc}
                </span>
              </span>
              <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-gold-deep">
                {t('overview.detail')}
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
