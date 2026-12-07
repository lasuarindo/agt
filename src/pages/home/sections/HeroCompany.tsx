import { ArrowRight } from 'lucide-react'
import { Trans, useTranslation } from 'react-i18next'
import { Button } from '@/shared/ui/Button'
import { Guilloche } from '@/shared/ui/Guilloche'
import { Seal } from '@/pages/home/components/Seal'

/** Dealt hero: statement over a security-print ground, facts docked at the foot. */
export default function HeroCompany() {
  const { t } = useTranslation(['home', 'overview'])

  const facts = [
    { value: t('home:hero.stat1Value'), label: t('home:hero.stat1Label') },
    { value: '5', label: t('home:statsSection.stat2Label') },
    { value: '99.9%', label: t('home:hero.stat3Label') },
    { value: 'ISO 27000', label: t('home:technologySection.feat6Title') },
  ]

  return (
    <section
      id="hero"
      data-enter
      aria-labelledby="hero-h"
      className="m-enter relative flex flex-col overflow-hidden bg-cream text-ink"
    >
      <Guilloche className="pointer-events-none absolute -right-40 -top-24 h-[40rem] w-[40rem] text-gold opacity-20 md:-right-24 md:opacity-25" />
      <Seal className="absolute right-6 top-24 hidden h-36 w-36 text-gold-deep/80 lg:block" />

      <div className="wrap relative py-24 md:py-28">
        <p className="mb-8 inline-flex items-center gap-3 border border-line bg-paper px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-gold-deep">
          <span>{t('home:hero.since')}</span>
          <span aria-hidden="true" className="h-3 w-px bg-line" />
          <span>{t('home:hero.pioneerPrefix')} {t('home:hero.pioneerRegion')}</span>
        </p>

        <h1 id="hero-h" className="max-w-[21ch] text-4xl font-normal leading-[1.1] tracking-[-0.04em] md:text-6xl">
          {t('home:heroVariants.newPunchy.titlePre')}{' '}
          <span className="text-gold-deep">{t('home:heroVariants.newPunchy.titleHighlight')}</span>
        </h1>

        <div className="mt-6 max-w-[62ch] space-y-3 text-base leading-relaxed text-muted md:text-lg">
          <Trans
            i18nKey="home:heroVariants.new.description"
            components={{ strong: <strong className="font-medium text-ink" /> }}
          />
          <Trans
            i18nKey="home:hero.subtitle2"
            components={{ strong: <strong className="font-medium text-ink" /> }}
          />
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button to="/contact" icon={<ArrowRight aria-hidden="true" className="h-5 w-5" />}>
            {t('home:hero.ctaPrimary')}
          </Button>
          <Button to="/services" variant="secondary" icon={<ArrowRight aria-hidden="true" className="h-5 w-5" />}>
            {t('home:hero.ctaSecondary')}
          </Button>
        </div>

        <div className="mt-16 flex items-center gap-3 border-t border-line pt-3">
          <span className="inline-flex min-h-6 items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-gold-deep">
            <span className="inline-flex h-6 items-center border border-line px-2 tabular-nums">AG</span>
            <span>{t('home:hero.since')} / {t('home:hero.pioneerRegion')}</span>
          </span>
          <span aria-hidden="true" className="h-px flex-1 bg-line" />
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label} className="group/fact">
              <span
                aria-hidden="true"
                className="mb-3 block h-px w-6 bg-line transition-all duration-300 group-hover/fact:w-12 group-hover/fact:bg-gold"
              />
              <dt className="text-xs font-medium uppercase tracking-[0.14em] text-muted">{fact.label}</dt>
              <dd className="mt-1 text-2xl font-normal tracking-tight md:text-3xl">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
