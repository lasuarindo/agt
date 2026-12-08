import { useTranslation } from 'react-i18next'
import { Clock } from 'lucide-react'
import { getPrivacyData } from '@/pages/legal/pages/privacy-policy/data'
import IntroductionRenderer from '@/pages/legal/pages/privacy-policy/sections/IntroductionRenderer'
import InformationCollectedRenderer from '@/pages/legal/pages/privacy-policy/sections/InformationCollectedRenderer'
import InformationUsageRenderer from '@/pages/legal/pages/privacy-policy/sections/InformationUsageRenderer'
import InformationSharingRenderer from '@/pages/legal/pages/privacy-policy/sections/InformationSharingRenderer'
import DataSecurityRenderer from '@/pages/legal/pages/privacy-policy/sections/DataSecurityRenderer'
import DataRetentionRenderer from '@/pages/legal/pages/privacy-policy/sections/DataRetentionRenderer'
import YourRightsRenderer from '@/pages/legal/pages/privacy-policy/sections/YourRightsRenderer'
import CookiesRenderer from '@/pages/legal/pages/privacy-policy/sections/CookiesRenderer'
import MinorsRenderer from '@/pages/legal/pages/privacy-policy/sections/MinorsRenderer'
import PolicyChangesRenderer from '@/pages/legal/pages/privacy-policy/sections/PolicyChangesRenderer'
import ContactUsRenderer from '@/pages/legal/pages/privacy-policy/sections/ContactUsRenderer'
import { Button } from '@/shared/ui/Button'

/** The policy body: eleven sections, the document stamp, then one action. */
export default function PrivacyPolicyContent() {
  const { t } = useTranslation('privacy')
  const { meta } = getPrivacyData(t)
  const ui = t('ui', { returnObjects: true }) as Record<string, string>

  return (
    <div className="order-1 space-y-14 lg:order-2 lg:col-span-9">
      <IntroductionRenderer />
      <InformationCollectedRenderer />
      <InformationUsageRenderer />
      <InformationSharingRenderer />
      <DataSecurityRenderer />
      <DataRetentionRenderer />
      <YourRightsRenderer />
      <CookiesRenderer />
      <MinorsRenderer />
      <PolicyChangesRenderer />
      <ContactUsRenderer />

      <div className="border border-line bg-cream p-6 text-center">
        <div className="flex items-center justify-center gap-2 text-gold-deep">
          <Clock aria-hidden="true" className="h-4 w-4" />
          <p className="text-xs font-medium uppercase tracking-[0.14em]">{ui.lastDocTitle}</p>
        </div>
        <p className="mt-3 text-2xl font-normal tabular-nums tracking-tight">{meta.lastUpdated}</p>
        <p className="mt-1 text-xs text-muted">
          {t('ui.versionSuffix', { version: meta.version, company: meta.company })}
        </p>
      </div>

      <div className="flex flex-col items-start gap-4 border-t border-line pt-6">
        <p className="text-sm text-muted">{ui.ctaText}</p>
        <Button to="/contact">{ui.ctaButton}</Button>
      </div>
    </div>
  )
}
