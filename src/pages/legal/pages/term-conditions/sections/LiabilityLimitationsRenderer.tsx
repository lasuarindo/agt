import { useTranslation } from 'react-i18next'
import { AlertTriangle } from 'lucide-react'
import CalloutBox from '@/pages/legal/pages/term-conditions/components/CalloutBox'
import TermsSection from '@/pages/legal/pages/term-conditions/components/TermsSection'
import { getTermsData } from '@/pages/legal/pages/term-conditions/data'

// ============================================================================
// LIABILITY LIMITATIONS
// ============================================================================
export default function LiabilityLimitationsRenderer() {
  const { t } = useTranslation('terms')
  const data = getTermsData(t).liabilityLimitations
  return (
    <TermsSection id="liabilityLimitations" title={data.title} icon={data.icon}>
      <div className="text-muted leading-relaxed space-y-4">
        <p>{data.intro}</p>
      </div>
      <div className="space-y-3 my-6">
        {data.exclusions.map((item: string, idx: number) => (
          <div key={idx} className="flex items-start gap-3 p-3 bg-cream border border-line">
            <AlertTriangle className="w-5 h-5 text-gold-deep shrink-0 mt-0.5" />
            <span className="text-sm text-ink">{item}</span>
          </div>
        ))}
      </div>
      <CalloutBox type={data.callout.type} title={data.callout.title}>
        <p>{data.callout.content}</p>
      </CalloutBox>
      <div className="text-muted leading-relaxed space-y-4">
        <p>{data.exceptions.intro}</p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          {data.exceptions.items.map((item: string, idx: number) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </div>
    </TermsSection>
  )
}
