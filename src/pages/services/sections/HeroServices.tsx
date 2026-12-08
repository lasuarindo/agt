import { useTranslation } from 'react-i18next'
import { PageHero } from '@/shared/ui/PageHero'

/**
 * `/services` hero. One idea: marking solutions for many industries. The three
 * stated facts are docked under the hairline, unchanged from the locale file.
 */
export default function HeroServices() {
  const { t } = useTranslation('services')
  const facts = [t('hero.stat1'), t('hero.stat2'), t('hero.stat3')]

  return (
    <PageHero
      id="services-hero"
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
