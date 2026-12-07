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
 * `/about` section `conviction` (cream). One idea: mission, vision, values.
 * Mission and vision are a two-column spread split by a hairline; the values
 * are index rows connected by one continuous thread. No cards, no serials.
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
      rule="short"
      eyebrow={t('missionVision.eyebrow')}
      title={`${t('missionVision.titlePre')} ${t('missionVision.titleHighlight')}`.trim()}
      lead={t('missionVision.subtitle')}
      tone="cream"
    >
      <div className="grid border-t border-line pt-8 md:grid-cols-2 md:gap-0 md:pt-10">
        {missionVision.map((row, index) => {
          const Icon = row.icon
          const letter = row.key === 'mission' ? 'M' : 'V'

          return (
            <article
              key={row.key}
              className={`relative ${index === 1 ? 'mt-8 md:mt-0 md:border-l md:border-line md:pl-10' : 'md:pr-10'}`}
            >
              <span
                aria-hidden="true"
                style={{ WebkitTextStroke: '1px var(--color-sand)' }}
                className="pointer-events-none absolute right-0 top-0 select-none text-[5rem] font-normal leading-none text-transparent opacity-60 md:text-[6rem]"
              >
                {letter}
              </span>

              <div className="relative">
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-gold-deep">
                  <Icon aria-hidden="true" className="h-4 w-4" />
                  {row.subtitle}
                </div>
                <h3 className="mt-4 max-w-[16ch] text-2xl font-normal leading-tight tracking-tight md:text-3xl">
                  {row.title}
                </h3>
                <p className="mt-3 max-w-[42ch] text-sm leading-relaxed text-muted md:text-base">
                  {row.content}
                </p>
              </div>
            </article>
          )
        })}
      </div>

      <div className="mt-12 md:mt-16">
        <div className="mb-5 flex items-center gap-3">
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-gold-deep">
            {t('coreValues.eyebrow')}
          </span>
          <span aria-hidden="true" className="h-px w-16 bg-line" />
        </div>

        <ul>
          {CORE_VALUES.map((value, index) => {
            const Icon = value.icon
            const first = index === 0
            const last = index === CORE_VALUES.length - 1

            return (
              <li key={value.key} className="group grid grid-cols-[1.5rem_1fr] gap-4">
                <span className="relative flex justify-center">
                  <span
                    aria-hidden="true"
                    className={`absolute left-1/2 w-px -translate-x-1/2 bg-line ${first ? 'top-6' : 'top-0'} ${last ? 'h-6' : 'bottom-0'}`}
                  />
                  <span
                    aria-hidden="true"
                    className="relative mt-5 h-2 w-2 rotate-45 border border-gold bg-cream transition-colors duration-300 group-hover:bg-gold"
                  />
                </span>

                <div className="border-b border-line py-5">
                  <div className="flex items-center gap-3">
                    <Icon aria-hidden="true" className="h-4 w-4 shrink-0 text-gold-deep" />
                    <h3 className="text-lg font-normal tracking-tight md:text-xl">
                      {t(`coreValues.${value.key}Title`)}
                    </h3>
                  </div>
                  <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-muted">
                    {t(`coreValues.${value.key}Desc`)}
                  </p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </Section>
  )
}
