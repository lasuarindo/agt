import { useTranslation } from 'react-i18next'
import { getClientsData, getUniqueClientCategories } from '@/entities/clients'
import { PageHero } from '@/shared/ui/PageHero'

/** `/partners/our-client` hero. One statement, two real counts. */
export default function HeroClientsSection() {
  const { t } = useTranslation('ourclients')
  const clients = getClientsData(t)
  const facts = [
    t('hero.statClients', { n: clients.length }),
    t('hero.statCategories', { n: getUniqueClientCategories(clients).length }),
  ]

  return (
    <PageHero
      id="our-clients-hero"
      eyebrow={t('hero.badge')}
      title={
        <>
          {t('hero.titlePre')}{' '}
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
