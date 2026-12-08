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
      <div className="text-muted leading-relaxed space-y-4">
        <p>{data.intro}</p>
      </div>
      <div className="space-y-4 my-6">
        {data.steps.map((item: { color: string; step: string; title: string; description: string }, idx: number) => (
          <div key={idx} className="flex items-start gap-4 p-5 bg-cream  border border-line">
            <div className={`w-12 h-12 border border-line bg-cream text-gold-deep flex items-center justify-center shrink-0 font-normal text-lg`}>
              {item.step}
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-ink mb-1">{item.title}</h4>
              <p className="text-sm text-muted leading-relaxed">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
      <CalloutBox type={data.callout.type} title={data.callout.title}>
        <p>{data.callout.content}</p>
      </CalloutBox>
    </TermsSection>
  )
}
