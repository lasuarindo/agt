import { useTranslation } from 'react-i18next'
import { PageHero } from '@/shared/ui/PageHero'

/**
 * `/technology` hero. One idea: the anti-counterfeit system. The three stated
 * standards are the docked facts, exactly as the locale file carries them.
 */
export default function HeroTechnology() {
  const { t } = useTranslation('technology')
  const facts = [t('hero.stat1'), t('hero.stat2'), t('hero.stat3')]

  return (
    <PageHero
      id="technology-hero"
      eyebrow={t('hero.eyebrow')}
      title={
        <>
          {t('hero.titleLine1')}{' '}
          <span className="text-gold-deep">{t('hero.titleHighlight')}</span>{' '}
          {t('hero.titleLine2')}
        </>
      }
      lead={t('hero.desc')}
    >
      <ul className="mt-16 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-4 text-xs font-medium uppercase tracking-[0.16em] text-gold-deep">
        {facts.map((fact) => (
          <li key={fact} className="inline-flex items-center gap-3">
            <span aria-hidden="true" className="h-1 w-1 bg-gold" />
            {fact}
          </li>
        ))}
      </ul>
    </PageHero>
  )
}
