import { useTranslation } from 'react-i18next'
import { ShieldCheck } from 'lucide-react'
import { getPrivacyData } from '@/pages/legal/pages/privacy-policy/data'
import PolicySection from '@/pages/legal/pages/privacy-policy/components/PolicySection'
import CalloutBox from '@/pages/legal/pages/privacy-policy/components/CalloutBox'
import RichText from '@/pages/legal/pages/privacy-policy/components/RichText'

export default function DataSecurityRenderer() {
  const { t } = useTranslation('privacy')
  const data = getPrivacyData(t).keamananData
  const ui = t('ui', { returnObjects: true }) as Record<string, string>
  return (
    <PolicySection id="keamanan-data" title={data.title} icon={data.icon}>
      <div className="text-muted leading-relaxed space-y-4">
        <p>{data.intro}</p>
      </div>

      <div className="bg-ink-soft  p-6 md:p-8 text-paper my-6 relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-5">
            <ShieldCheck className="w-6 h-6 text-sand" />
            <h3 className="text-xl font-medium">{ui.securityStandardsTitle}</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.standards.map((item: { label: string; value: string }, idx: number) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-paper/5 border border-sand/30">
                <span className="text-sm text-paper/70">{item.label}</span>
                <span className="text-sm font-medium text-sand">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="text-muted leading-relaxed space-y-4">
        <p>{ui.securityAdditional}</p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          {data.additionalMeasures.map((measure: string, idx: number) => (
            <li key={idx}>{measure}</li>
          ))}
        </ul>
      </div>

      {data.callout && (
        <CalloutBox type={data.callout.type} title={data.callout.title}>
          <RichText content={data.callout.content} />
          {data.callout.list && (
            <ul className="list-disc list-inside mt-2 space-y-1">
              {data.callout.list.map((item: string, idx: number) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          )}
        </CalloutBox>
      )}
    </PolicySection>
  )
}