import { useTranslation } from 'react-i18next'
import { PageHero } from '@/shared/ui/PageHero'

/**
 * `/partners` hero. One idea: the partner ecosystem. Statement hero; the real
 * partner counts come from the sections below, not from typed copy.
 */
export default function HeroPartner() {
  const { t } = useTranslation('partners')
  const facts = [t('hero.stat1'), t('hero.stat2'), t('hero.stat3')]

  return (
    <PageHero
      id="partners-hero"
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
