import { useTranslation } from 'react-i18next'
import { XCircle } from 'lucide-react'
import CalloutBox from '@/pages/legal/pages/term-conditions/components/CalloutBox'
import TermsSection from '@/pages/legal/pages/term-conditions/components/TermsSection'
import { getTermsData } from '@/pages/legal/pages/term-conditions/data'

// ============================================================================
// USER OBLIGATIONS
// ============================================================================
export default function UserObligationsRenderer() {
  const { t } = useTranslation('terms')
  const data = getTermsData(t).userObligations
  return (
    <TermsSection id="userObligations" title={data.title} icon={data.icon}>
      <div className="text-gray-600 leading-relaxed space-y-4">
        <p>{data.intro}</p>
      </div>
      <div className="space-y-3 my-6">
        {data.prohibitedActions.map((item: string, idx: number) => (
          <div key={idx} className="flex items-start gap-3 p-3 bg-red-50/50 rounded-xl border border-red-100">
            <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
            <span className="text-sm text-gray-700">{item}</span>
          </div>
        ))}
      </div>
      <CalloutBox type={data.callout.type as any} title={data.callout.title}>
        <p>{data.callout.content}</p>
      </CalloutBox>
    </TermsSection>
  )
}
