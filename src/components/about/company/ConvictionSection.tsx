import { Eye, Globe, Heart, Lightbulb, Shield, Target, TrendingUp, Users, type LucideIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Section } from '@/ui/Section'

const missionIcon: LucideIcon = Target
const visionIcon: LucideIcon = Eye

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
  const MissionIcon = missionIcon
  const VisionIcon = visionIcon

  const missionVision = [
    {
      key: 'mission',
      icon: MissionIcon,
      title: t('missionVision.missionTitle'),
      subtitle: t('missionVision.missionSubtitle'),
      content: t('missionVision.missionContent'),
    },
    {
      key: 'vision',
      icon: VisionIcon,
      title: t('missionVision.visionTitle'),
      subtitle: t('missionVision.visionSubtitle'),
      content: t('missionVision.visionContent'),
    },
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
            <article key={row.key} className="rounded-[var(--radius-card)] border border-line bg-paper p-6 md:p-8">
              <div className="flex items-start gap-4">
                <Icon aria-hidden="true" className="mt-1 h-6 w-6 shrink-0 text-gold-deep" />
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-gold-deep">{row.subtitle}</p>
                  <h3 className="mt-1 text-xl font-normal tracking-tight md:text-2xl">{row.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">{row.content}</p>
                </div>
              </div>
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
              <li key={value.key} className="rounded-[var(--radius-card)] border border-line bg-paper p-5 md:p-6">
                <Icon aria-hidden="true" className="h-5 w-5 text-gold-deep" />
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
