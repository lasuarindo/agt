import { useTranslation } from 'react-i18next'
import CalloutBox from '@/pages/legal/pages/term-conditions/components/CalloutBox'
import TermsSection from '@/pages/legal/pages/term-conditions/components/TermsSection'
import { getTermsData } from '@/pages/legal/pages/term-conditions/data'

// ============================================================================
// DISPUTE RESOLUTION
// ============================================================================
export default function DisputeResolutionRenderer() {
  const { t } = useTranslation('terms')
  const data = getTermsData(t).disputeResolution
  return (
    <TermsSection id="disputeResolution" title={data.title} icon={data.icon}>
      <div className="text-gray-600 leading-relaxed space-y-4">
        <p>{data.intro}</p>
      </div>
      <div className="space-y-4 my-6">
        {data.steps.map((item: any, idx: number) => (
          <div key={idx} className="flex items-start gap-4 p-5 bg-[#FAF8F5] rounded-2xl border border-gray-100">
            <div className={`w-12 h-12 bg-${item.color}-100 text-${item.color}-600 rounded-xl flex items-center justify-center shrink-0 font-extrabold text-lg`}>
              {item.step}
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-[#1A1A1A] mb-1">{item.title}</h4>
              <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
      <CalloutBox type={data.callout.type as any} title={data.callout.title}>
        <p>{data.callout.content}</p>
      </CalloutBox>
    </TermsSection>
  )
}
