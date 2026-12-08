import { useTranslation } from 'react-i18next'
import { getTermsData } from '@/pages/legal/pages/term-conditions/data'
import { PageHero } from '@/shared/ui/PageHero'

/**
 * Terms hero: document identity first, then effective date, version and the
 * stated jurisdiction.
 */
export default function HeroTerms() {
  const { t } = useTranslation('terms')
  const { meta } = getTermsData(t)
  const ui = t('ui', { returnObjects: true }) as Record<string, string>

  return (
    <PageHero
      id="terms-hero"
      eyebrow={ui.heroBadge}
      title={
        <>
          {ui.heroTitlePre}{' '}
          <span className="text-gold-deep">{ui.heroTitleHighlight}</span>
        </>
      }
      lead={t('ui.heroDesc', { company: meta.company })}
      facts={[
        { value: meta.effectiveDate, label: ui.effectiveLabel },
        { value: meta.version, label: ui.versionLabel },
        { value: meta.jurisdiction, label: ui.lawLabel },
      ]}
    />
  )
}
