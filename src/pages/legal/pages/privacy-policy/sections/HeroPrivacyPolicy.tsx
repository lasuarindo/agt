import { useTranslation } from 'react-i18next'
import { getPrivacyData } from '@/pages/legal/pages/privacy-policy/data'
import { PageHero } from '@/shared/ui/PageHero'

/**
 * Privacy hero: document identity first, then the three facts a reader checks
 * before trusting a policy: last update, version and compliance.
 */
export default function HeroPrivacyPolicy() {
  const { t } = useTranslation('privacy')
  const { meta } = getPrivacyData(t)
  const ui = t('ui', { returnObjects: true }) as Record<string, string>

  return (
    <PageHero
      id="privacy-hero"
      eyebrow={ui.heroBadge}
      title={
        <>
          {ui.heroTitlePre}{' '}
          <span className="text-gold-deep">{ui.heroTitleHighlight}</span>
        </>
      }
      lead={t('ui.heroDesc', { company: meta.company })}
      facts={[
        { value: meta.lastUpdated, label: ui.lastUpdatedLabel },
        { value: meta.version, label: ui.versionLabel },
      ]}
    />
  )
}
