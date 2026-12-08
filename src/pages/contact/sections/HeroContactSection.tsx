import { useTranslation } from 'react-i18next'
import { getOfficesData } from '@/entities/offices'
import { PageHero } from '@/shared/ui/PageHero'

/**
 * `/contact` hero. One idea: talk to us. Statement hero with the real contact
 * facts docked under a hairline; the office ledger below does the rest.
 */
export default function HeroContactSection() {
  const { t } = useTranslation('contact')
  const offices = getOfficesData(t)
  const facts = [
    t('hero.stat1'),
    t('hero.statOffices', { n: offices.length }),
    t('hero.stat3'),
  ]

  return (
    <PageHero
      id="contact-hero"
      eyebrow={t('hero.eyebrow')}
      title={
        <>
          {t('hero.titleLine1')}{' '}
          <span className="text-gold-deep">{t('hero.titleHighlight')}</span>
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
