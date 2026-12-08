import { ArrowRight } from 'lucide-react'
import { Trans, useTranslation } from 'react-i18next'
import { Button } from '@/shared/ui/Button'
import { Guilloche } from '@/shared/ui/Guilloche'

/**
 * `/about` hero (index `AG`, id `about-hero`, cream).
 * One idea: eight years protecting authenticity. Statement hero, `about.hero`,
 * hard fact "Since 2017" (`home.hero.since`, same wording in both languages),
 * one CTA to `/contact`. Type-led; `data-enter` appears on the hero only.
 *
 * Photo slot (client photo, none exists yet): no image is rendered; a real
 * photograph would sit beside the statement once supplied. See ADR 0010.
 */
export default function AboutHeroSection() {
  const { t } = useTranslation(['about', 'home'])

  return (
    <section
      id="about-hero"
      data-enter
      aria-labelledby="about-hero-h"
      className="m-enter u-enter relative flex flex-col overflow-hidden bg-cream text-ink"
    >
      <Guilloche className="pointer-events-none absolute -right-40 -top-24 h-[38rem] w-[38rem] text-gold opacity-20 md:-right-24 md:opacity-25" />
      <div className="wrap relative py-24 md:py-28">
        <div className="mb-8 flex items-center gap-3">
          <span className="inline-flex h-6 items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-gold-deep">
            <span className="inline-flex h-6 items-center border border-line px-2 tabular-nums">AG</span>
            <span>{t('about:hero.eyebrow')}</span>
          </span>
          <span aria-hidden="true" className="h-px flex-1 bg-line" />
        </div>

        <h1 id="about-hero-h" className="max-w-[24ch] text-4xl font-normal leading-[1.05] tracking-[-0.04em] md:text-6xl lg:text-7xl">
          {t('about:hero.titleTop')}{' '}
          <span className="text-gold-deep">{t('about:hero.titleHighlight')}</span>{' '}
          {t('about:hero.titleRegion')}
        </h1>

        <div className="mt-6 max-w-[62ch] space-y-3 text-base leading-relaxed text-muted md:text-lg">
          <Trans
            i18nKey="about:hero.desc"
            components={{ strong: <strong className="font-medium text-ink" /> }}
          />
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button to="/contact" icon={<ArrowRight aria-hidden="true" className="h-5 w-5" />}>
            {t('home:hero.ctaPrimary')}
          </Button>
        </div>

        <p className="mt-16 inline-flex items-center gap-3 border-t border-line pt-3 text-xs font-medium uppercase tracking-[0.18em] text-gold-deep">
          <span className="inline-flex h-6 items-center border border-line px-2 tabular-nums">2017</span>
          <span>{t('home:hero.since')}</span>
        </p>
      </div>
    </section>
  )
}
