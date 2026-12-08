import { useState } from 'react'
import { Eye, Globe, Heart, Lightbulb, Shield, Target, TrendingUp, Users, type LucideIcon } from 'lucide-react'
import { useTranslation } from 'react-i18next'

const CORE_VALUES: { key: string; icon: LucideIcon }[] = [
  { key: 'integrity', icon: Shield },
  { key: 'innovation', icon: Lightbulb },
  { key: 'care', icon: Heart },
  { key: 'collaboration', icon: Users },
  { key: 'excellence', icon: TrendingUp },
  { key: 'impact', icon: Globe },
]

export type ConvictionLayout = 'panels' | 'spread' | 'manifesto'
export type ConvictionCopy = 'current' | 'tight'
export type ValuesVariant = 'grid' | 'list' | 'stamps' | 'index' | 'selector' | 'thread'

interface CopySet {
  eyebrow: string
  title: string
  subtitle: string
  missionTitle: string
  missionSubtitle: string
  missionContent: string
  visionTitle: string
  visionSubtitle: string
  visionContent: string
}

/**
 * Draft copy, preview only: same claims as the source, fewer words. Kept out of
 * the locale files until approved.
 */
const TIGHT_COPY: Record<'id' | 'en', Pick<CopySet, 'subtitle' | 'missionContent' | 'visionContent'>> = {
  id: {
    subtitle: 'Arah yang memandu keputusan kami dalam membangun masa depan autentikasi produk.',
    missionContent:
      'Menyediakan teknologi autentikasi yang terjangkau, akurat, dan mudah diadopsi brand di Asia Pasifik sesuai ISO/IEC 27000:2016, sambil terus berinovasi melawan produk palsu dan melindungi konsumen.',
    visionContent:
      'Menjadi standar global anti-counterfeit yang melindungi produk dan konsumen, sehingga setiap produk dapat diverifikasi keasliannya dengan mudah.',
  },
  en: {
    subtitle: 'The direction behind every decision we make in building the future of product authentication.',
    missionContent:
      'Provide authentication technology that is affordable, accurate, and easy for brands across Asia Pacific to adopt to ISO/IEC 27000:2016 standards, while continuing to innovate against counterfeit products and protect consumers.',
    visionContent:
      'Become the global anti-counterfeit standard that protects products and consumers, so every product can be verified easily.',
  },
}

const TIGHT_VALUE_DESC: Record<'id' | 'en', Record<string, string>> = {
  id: {
    integrity: 'Jujur dan transparan di setiap keputusan, dengan etika yang menjaga kepercayaan mitra dan konsumen.',
    innovation: 'Terus berinovasi dengan teknologi terdepan untuk melawan pemalsuan dan menjawab tantangan baru.',
  },
  en: {
    integrity: 'Honest and transparent in every decision, with ethics that keep partners and consumers trusting us.',
    innovation: 'Continually innovating with cutting-edge technology to fight counterfeiting and answer new challenges.',
  },
}

function SectionHead({ copy }: { copy: CopySet }) {
  return (
    <>
      <div className="flex items-center gap-3">
        <span className="text-xs font-medium uppercase tracking-[0.18em] text-gold-deep">{copy.eyebrow}</span>
        <span aria-hidden="true" className="h-px w-16 bg-line" />
      </div>
      <h2 className="mt-4 max-w-[20ch] text-3xl font-normal leading-tight tracking-[-0.03em] md:text-5xl">
        {copy.title}
      </h2>
      <p className="mt-3 max-w-[62ch] text-base leading-relaxed text-muted md:text-lg">{copy.subtitle}</p>
    </>
  )
}

function ValuesBlock({
  variant,
  getDesc,
  valueIndex,
  onSelect,
}: {
  variant: ValuesVariant
  getDesc: (key: string) => string
  valueIndex: number
  onSelect: (index: number) => void
}) {
  const { t } = useTranslation('about')
  const active = CORE_VALUES[valueIndex] ?? CORE_VALUES[0]

  const head = (
    <div className="flex items-center gap-3">
      <span className="text-xs font-medium uppercase tracking-[0.18em] text-gold-deep">
        {t('coreValues.eyebrow')}
      </span>
      <span aria-hidden="true" className="h-px w-16 bg-line" />
    </div>
  )

  if (variant === 'list') {
    return (
      <div className="mt-12">
        {head}
        <dl className="mt-5 grid gap-x-10 border-t border-line md:grid-cols-2">
          {CORE_VALUES.map((value) => {
            const Icon = value.icon
            return (
              <div key={value.key} className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-line py-5">
                <Icon aria-hidden="true" className="mt-0.5 h-4 w-4 text-gold-deep" />
                <div>
                  <dt className="text-lg font-normal tracking-tight">{t(`coreValues.${value.key}Title`)}</dt>
                  <dd className="mt-1 max-w-[48ch] text-sm leading-relaxed text-muted">{getDesc(value.key)}</dd>
                </div>
              </div>
            )
          })}
        </dl>
      </div>
    )
  }

  if (variant === 'stamps') {
    return (
      <div className="mt-12">
        {head}
        <ul className="mt-5 grid grid-cols-1 gap-px bg-line sm:grid-cols-2 md:grid-cols-3">
          {CORE_VALUES.map((value) => {
            const Icon = value.icon
            return (
              <li
                key={value.key}
                className="group relative overflow-hidden bg-cream p-6 transition-colors duration-300 hover:bg-paper"
              >
                <Icon
                  aria-hidden="true"
                  className="absolute -right-4 -top-4 h-24 w-24 stroke-[0.5] text-gold/15 transition-colors duration-300 group-hover:text-gold/25"
                />
                <div className="relative">
                  <span className="flex h-8 w-8 items-center justify-center border border-line bg-paper text-gold-deep">
                    <Icon aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <h3 className="mt-5 text-xl font-normal tracking-tight">{t(`coreValues.${value.key}Title`)}</h3>
                  <p className="mt-2 max-w-[36ch] text-sm leading-relaxed text-muted">{getDesc(value.key)}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    )
  }

  if (variant === 'index') {
    return (
      <div className="mt-12">
        {head}
        <ul className="mt-5 border-t border-line">
          {CORE_VALUES.map((value) => {
            const Icon = value.icon
            return (
              <li
                key={value.key}
                className="grid grid-cols-[2rem_1fr] items-baseline gap-4 border-b border-line py-5 md:grid-cols-[2rem_14rem_1fr] md:gap-8"
              >
                <Icon aria-hidden="true" className="h-4 w-4 text-gold-deep" />
                <h3 className="text-xl font-normal tracking-tight md:text-2xl">{t(`coreValues.${value.key}Title`)}</h3>
                <p className="col-span-2 max-w-[52ch] text-sm leading-relaxed text-muted md:col-span-1">{getDesc(value.key)}</p>
              </li>
            )
          })}
        </ul>
      </div>
    )
  }

  if (variant === 'thread') {
    return (
      <div className="mt-12">
        {head}
        <ul className="mt-5">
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
                  <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-muted">{getDesc(value.key)}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    )
  }

  if (variant === 'selector') {
    const ActiveIcon = active.icon
    return (
      <div className="mt-12">
        {head}
        <div className="mt-5 grid border border-line bg-paper md:grid-cols-[16rem_1fr]">
          <div
            role="group"
            aria-label={t('coreValues.eyebrow')}
            className="flex flex-col border-b border-line md:border-b-0 md:border-r"
          >
            {CORE_VALUES.map((value, index) => {
              const Icon = value.icon
              const isActive = index === valueIndex
              return (
                <button
                  key={value.key}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => onSelect(index)}
                  className={`flex min-h-11 items-center gap-3 border-b border-line px-4 text-left text-sm transition-colors last:border-b-0 ${
                    isActive ? 'bg-cream text-ink' : 'text-muted hover:bg-cream/60 hover:text-ink'
                  }`}
                >
                  <Icon aria-hidden="true" className="h-4 w-4" />
                  {t(`coreValues.${value.key}Title`)}
                </button>
              )
            })}
          </div>
          <div className="flex flex-col justify-center p-6 md:p-8">
            <ActiveIcon aria-hidden="true" className="h-6 w-6 text-gold-deep" />
            <h3 className="mt-4 text-2xl font-normal tracking-tight">{t(`coreValues.${active.key}Title`)}</h3>
            <p className="mt-2 max-w-[46ch] text-sm leading-relaxed text-muted md:text-base">{getDesc(active.key)}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="mt-12">
      {head}
      <ul className="mt-5 grid grid-cols-1 gap-px bg-line sm:grid-cols-2 md:grid-cols-3">
        {CORE_VALUES.map((value) => {
          const Icon = value.icon
          return (
            <li
              key={value.key}
              className="group flex flex-col bg-cream p-5 transition-colors duration-300 hover:bg-paper md:p-6"
            >
              <span className="flex h-9 w-9 items-center justify-center border border-line bg-paper text-gold-deep transition-colors duration-300 group-hover:border-gold">
                <Icon aria-hidden="true" className="h-4 w-4" />
              </span>
              <h3 className="mt-4 text-lg font-normal tracking-tight md:text-xl">{t(`coreValues.${value.key}Title`)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{getDesc(value.key)}</p>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

/** Same section, three compositions, an optional tighter copy set and value layouts. */
export function ConvictionVariant({
  layout,
  copy = 'current',
  valuesVariant,
  valuesOnly = false,
}: {
  layout: ConvictionLayout
  copy?: ConvictionCopy
  valuesVariant?: ValuesVariant
  valuesOnly?: boolean
}) {
  const { t, i18n } = useTranslation('about')
  const lang = i18n.language.startsWith('en') ? 'en' : 'id'
  const [valueIndex, setValueIndex] = useState(0)

  const base: CopySet = {
    eyebrow: t('missionVision.eyebrow'),
    title: `${t('missionVision.titlePre')} ${t('missionVision.titleHighlight')}`.trim(),
    subtitle: t('missionVision.subtitle'),
    missionTitle: t('missionVision.missionTitle'),
    missionSubtitle: t('missionVision.missionSubtitle'),
    missionContent: t('missionVision.missionContent'),
    visionTitle: t('missionVision.visionTitle'),
    visionSubtitle: t('missionVision.visionSubtitle'),
    visionContent: t('missionVision.visionContent'),
  }
  const copySet: CopySet = copy === 'tight' ? { ...base, ...TIGHT_COPY[lang] } : base

  const getDesc = (key: string) =>
    copy === 'tight' ? TIGHT_VALUE_DESC[lang][key] ?? t(`coreValues.${key}Desc`) : t(`coreValues.${key}Desc`)

  const resolvedValues: ValuesVariant =
    valuesVariant ?? (layout === 'panels' ? 'grid' : layout === 'manifesto' ? 'index' : 'list')

  const rows = [
    { key: 'mission', icon: Target, title: copySet.missionTitle, subtitle: copySet.missionSubtitle, content: copySet.missionContent, letter: 'M' },
    { key: 'vision', icon: Eye, title: copySet.visionTitle, subtitle: copySet.visionSubtitle, content: copySet.visionContent, letter: 'V' },
  ]

  const values = (
    <ValuesBlock
      variant={resolvedValues}
      getDesc={getDesc}
      valueIndex={valueIndex}
      onSelect={setValueIndex}
    />
  )

  if (valuesOnly) {
    return (
      <div className="bg-cream text-ink">
        <div className="wrap py-8">{values}</div>
      </div>
    )
  }

  return (
    <div className="bg-cream text-ink">
      <div className="wrap py-10 md:py-14">
        <SectionHead copy={copySet} />

        {layout === 'panels' && (
          <>
            <div className="mt-8 grid gap-4 md:grid-cols-2 md:gap-6">
              {rows.map((row) => {
                const Icon = row.icon
                return (
                  <article key={row.key} className="group relative overflow-hidden border border-line bg-paper p-6 md:p-8">
                    <span
                      aria-hidden="true"
                      style={{ WebkitTextStroke: '1px var(--color-sand)' }}
                      className="pointer-events-none absolute -right-1 -top-8 select-none text-[7rem] font-normal leading-none text-transparent opacity-50 md:text-[9rem]"
                    >
                      {row.letter}
                    </span>
                    <div className="relative">
                      <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-gold-deep">
                        <Icon aria-hidden="true" className="h-4 w-4" />
                        {row.subtitle}
                      </div>
                      <h3 className="mt-8 text-2xl font-normal tracking-tight md:text-3xl">{row.title}</h3>
                      <p className="mt-3 max-w-[42ch] text-sm leading-relaxed text-muted md:text-base">{row.content}</p>
                      <span aria-hidden="true" className="mt-6 block h-px w-10 bg-gold transition-all duration-300 group-hover:w-16" />
                    </div>
                  </article>
                )
              })}
            </div>
            {values}
          </>
        )}

        {layout === 'spread' && (
          <>
            <div className="mt-10 grid border-t border-line pt-8 md:grid-cols-2 md:gap-0 md:pt-10">
              {rows.map((row, index) => {
                const Icon = row.icon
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
                      {row.letter}
                    </span>
                    <div className="relative">
                      <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-gold-deep">
                        <Icon aria-hidden="true" className="h-4 w-4" />
                        {row.subtitle}
                      </div>
                      <h3 className="mt-4 max-w-[16ch] text-2xl font-normal leading-tight tracking-tight md:text-3xl">{row.title}</h3>
                      <p className="mt-3 max-w-[42ch] text-sm leading-relaxed text-muted md:text-base">{row.content}</p>
                    </div>
                  </article>
                )
              })}
            </div>
            {values}
          </>
        )}

        {layout === 'manifesto' && (
          <>
            <div className="mt-10 border-t border-line">
              {rows.map((row) => {
                const Icon = row.icon
                return (
                  <article key={row.key} className="grid gap-3 border-b border-line py-8 md:grid-cols-[8rem_1fr] md:gap-10 md:py-10">
                    <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-gold-deep md:block">
                      <Icon aria-hidden="true" className="h-4 w-4" />
                      <span className="md:mt-2 md:block">{row.subtitle}</span>
                    </div>
                    <p className="max-w-[26ch] text-2xl font-normal leading-snug tracking-tight text-ink md:max-w-[34ch] md:text-4xl">
                      {row.content}
                    </p>
                  </article>
                )
              })}
            </div>
            {values}
          </>
        )}
      </div>
    </div>
  )
}
