import { useTranslation } from 'react-i18next'
import { CheckCircle2 } from 'lucide-react'
import CalloutBox from '@/pages/legal/pages/term-conditions/components/CalloutBox'
import iconMap from '@/pages/legal/pages/term-conditions/components/IconMap'
import TermsSection from '@/pages/legal/pages/term-conditions/components/TermsSection'
import { getTermsData } from '@/pages/legal/pages/term-conditions/data'

// ============================================================================
// SERVICE TERMINATION
// ============================================================================
export default function ServiceTerminationRenderer() {
  const { t } = useTranslation('terms')
  const data = getTermsData(t).serviceTermination
  return (
    <TermsSection id="serviceTermination" title={data.title} icon={data.icon}>
      <div className="text-muted leading-relaxed space-y-4">
        <p>{data.intro}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
        <div className="p-5 bg-paper border border-line ">
          <h4 className="font-medium text-ink mb-3 flex items-center gap-2">
            {iconMap[data.byUser.icon]}
            {data.byUser.title}
          </h4>
          <ul className="space-y-2 text-sm text-muted">
            {data.byUser.items.map((item: string, idx: number) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-gold-deep shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="p-5 bg-paper border border-line ">
          <h4 className="font-medium text-ink mb-3 flex items-center gap-2">
            {iconMap[data.byCompany.icon]}
            {data.byCompany.title}
          </h4>
          <ul className="space-y-2 text-sm text-muted">
            {data.byCompany.items.map((item: string, idx: number) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-gold-deep shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <CalloutBox type={data.callout.type} title={data.callout.title}>
        <p>{data.callout.content}</p>
      </CalloutBox>
    </TermsSection>
  )
}
