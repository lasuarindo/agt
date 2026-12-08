import { useTranslation } from 'react-i18next'
import { BarChart3, Database, Lock, QrCode, type LucideIcon } from 'lucide-react'
import { Section } from '@/shared/ui/Section'

interface Technology {
  title: string
  subtitle?: string
  desc: string
  features?: string[]
  stats?: { value: string; label: string }[]
}

const ICONS: LucideIcon[] = [Database, Lock, QrCode, BarChart3]

/**
 * Four infrastructure capabilities in one hairline grid. The `Core` flag is
 * positional (the first and last cells carry stats), not typed into copy.
 */
export default function TechnologyStackSection() {
  const { t } = useTranslation('technology')
  const technologies = t('stack.technologies', { returnObjects: true }) as Technology[]

  return (
    <Section
      id="stack"
      eyebrow={t('stack.eyebrow')}
      title={`${t('stack.titlePre')} ${t('stack.titleHighlight')}`}
      lead={t('stack.subtitle')}
      tone="paper"
    >
      <ul className="grid gap-px border border-line bg-line md:grid-cols-2">
        {technologies.map((tech, index) => {
          const Icon = ICONS[index] ?? Database
          return (
            <li key={tech.title} className="flex flex-col bg-paper p-5 md:p-6">
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex h-10 w-10 items-center justify-center border border-line bg-cream text-gold-deep">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <span className="text-xs font-medium tabular-nums tracking-[0.18em] text-gold-deep">
                  0{index + 1}
                </span>
              </div>

              {tech.subtitle && (
                <p className="mt-5 text-[0.625rem] font-medium uppercase tracking-[0.16em] text-muted">
                  {tech.subtitle}
                </p>
              )}
              <h3 className="mt-1 text-xl tracking-tight md:text-2xl">{tech.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{tech.desc}</p>

              {tech.features && tech.features.length > 0 && (
                <ul className="mt-4 space-y-1.5">
                  {tech.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-muted">
                      <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-gold" />
                      {feature}
                    </li>
                  ))}
                </ul>
              )}

              {tech.stats && tech.stats.length > 0 && (
                <dl className="mt-auto grid grid-cols-2 gap-px border-t border-line pt-4 md:mt-6">
                  {tech.stats.map((stat) => (
                    <div key={stat.label}>
                      <dd className="text-lg font-normal tabular-nums tracking-tight">{stat.value}</dd>
                      <dt className="mt-0.5 text-[0.625rem] uppercase tracking-[0.14em] text-muted">
                        {stat.label}
                      </dt>
                    </div>
                  ))}
                </dl>
              )}
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
