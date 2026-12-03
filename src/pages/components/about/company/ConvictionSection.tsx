import { Eye, Globe, Heart, Lightbulb, Shield, Target, TrendingUp, Users, type LucideIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Section } from '@/shared/ui/Section'

/** Six core values; keys are `about.coreValues.<key>Title` / `<key>Desc`. */
const CORE_VALUES: { key: string; icon: LucideIcon }[] = [
  { key: 'integrity', icon: Shield },
  { key: 'innovation', icon: Lightbulb },
  { key: 'care', icon: Heart },
  { key: 'collaboration', icon: Users },
  { key: 'excellence', icon: TrendingUp },
  { key: 'impact', icon: Globe },
]

/**
 * `/about` section 02 `conviction` (cream). One idea: mission, vision, values.
 * `about.missionVision` rows + `about.coreValues` 3x2 grid. No images.
 */
export default function ConvictionSection() {
  const { t } = useTranslation('about')

  const missionVision = [
    { key: 'mission', icon: Target, title: t('missionVision.missionTitle'), subtitle: t('missionVision.missionSubtitle'), content: t('missionVision.missionContent') },
    { key: 'vision', icon: Eye, title: t('missionVision.visionTitle'), subtitle: t('missionVision.visionSubtitle'), content: t('missionVision.visionContent') },
  ]

  return (
    <Section
      id="conviction"
      index="02"
      eyebrow={t('missionVision.eyebrow')}
      title={`${t('missionVision.titlePre')} ${t('missionVision.titleHighlight')}`.trim()}
      lead={t('missionVision.subtitle')}
      tone="cream"
      screens={2}
    >
      <div className="grid gap-4 md:grid-cols-2 md:gap-6">
        {missionVision.map((row) => {
          const Icon = row.icon
          return (
            <article key={row.key} className="u-lift rounded-[var(--radius-card)] border border-line bg-paper p-6 md:p-8">
              <span aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-cream text-gold-deep">
                <Icon className="h-6 w-6" />
              </span>
              <p className="mt-5 text-xs font-medium uppercase tracking-[0.18em] text-gold-deep">{row.subtitle}</p>
              <h3 className="mt-1 text-xl font-normal tracking-tight md:text-2xl">{row.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">{row.content}</p>
            </article>
          )
        })}
      </div>

      <div className="mt-10 md:mt-14">
        <div className="mb-6 flex items-center gap-3">
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-gold-deep">{t('coreValues.eyebrow')}</span>
          <span aria-hidden="true" className="h-px flex-1 bg-line" />
        </div>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-6">
          {CORE_VALUES.map((value) => {
            const Icon = value.icon
            return (
              <li key={value.key} className="u-lift rounded-[var(--radius-card)] border border-line bg-paper p-5 md:p-6">
                <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-cream text-gold-deep">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-3 text-lg font-normal tracking-tight md:text-xl">{t(`coreValues.${value.key}Title`)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{t(`coreValues.${value.key}Desc`)}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </Section>
  )
}
