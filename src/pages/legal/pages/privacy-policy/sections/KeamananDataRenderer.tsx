import { useTranslation } from 'react-i18next'
import { ShieldCheck } from 'lucide-react'
import { getPrivacyData } from '@/pages/legal/pages/privacy-policy/data'
import PolicySection from '@/pages/legal/pages/privacy-policy/components/PolicySection'
import CalloutBox from '@/pages/legal/pages/privacy-policy/components/CalloutBox'
import RichText from '@/pages/legal/pages/privacy-policy/components/RichText'

export default function KeamananDataRenderer() {
  const { t } = useTranslation('privacy')
  const data = getPrivacyData(t).keamananData
  const ui = t('ui', { returnObjects: true }) as Record<string, string>
  return (
    <PolicySection id="keamanan-data" title={data.title} icon={data.icon}>
      <div className="text-gray-600 leading-relaxed space-y-4">
        <p>{data.intro}</p>
      </div>

      <div className="bg-linear-to-br from-[#1A1A1A] to-[#2a2a2a] rounded-2xl p-6 md:p-8 text-white my-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-5">
            <ShieldCheck className="w-6 h-6 text-[#E8D09E]" />
            <h3 className="text-xl font-bold">{ui.securityStandardsTitle}</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.standards.map((item: any, idx: number) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10">
                <span className="text-sm text-gray-300">{item.label}</span>
                <span className="text-sm font-bold text-[#E8D09E]">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="text-gray-600 leading-relaxed space-y-4">
        <p>{ui.securityAdditional}</p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          {data.additionalMeasures.map((measure: string, idx: number) => (
            <li key={idx}>{measure}</li>
          ))}
        </ul>
      </div>

      {data.callout && (
        <CalloutBox type={data.callout.type as any} title={data.callout.title}>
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