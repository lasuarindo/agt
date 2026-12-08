import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { ArrowRight, ScanLine, Shield, Sparkles, Users } from 'lucide-react'
import { Section } from '@/shared/ui/Section'

/** Related reading; each item maps to one real route. */
const RESOURCES: { href: string; icon: ReactNode }[] = [
  { href: '/technology', icon: <ScanLine className="h-5 w-5" /> },
  { href: '/services/hologram', icon: <Sparkles className="h-5 w-5" /> },
  { href: '/partners/our-client', icon: <Users className="h-5 w-5" /> },
  { href: '/privacy-policy', icon: <Shield className="h-5 w-5" /> },
]

export default function RelatedResourcesSection() {
  const { t } = useTranslation('faq')
  const items = t('resources.items', { returnObjects: true }) as { title: string; desc: string }[]

  return (
    <Section
      id="resources"
      eyebrow={t('resources.eyebrow')}
      title={`${t('resources.titlePre')} ${t('resources.titleHighlight')}`}
      lead={t('resources.subtitle')}
      tone="paper"
    >
      <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, index) => {
          const resource = RESOURCES[index]
          if (!resource) return null

          return (
            <li key={item.title} className="bg-paper">
              <Link
                to={resource.href}
                className="group flex h-full min-h-11 flex-col p-5 transition-colors duration-200 hover:bg-cream"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center border border-line bg-cream text-gold-deep">
                  {resource.icon}
                </span>
                <span className="mt-4 block text-base tracking-tight">{item.title}</span>
                <span className="mt-2 block flex-1 text-sm leading-relaxed text-muted">{item.desc}</span>
                <span className="mt-4 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-gold-deep">
                  {t('resources.cta')}
                  <ArrowRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
