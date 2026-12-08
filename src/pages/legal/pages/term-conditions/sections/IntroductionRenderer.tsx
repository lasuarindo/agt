import { useTranslation } from 'react-i18next'
import CalloutBox from '@/pages/legal/pages/term-conditions/components/CalloutBox'
import RichText from '@/pages/legal/pages/term-conditions/components/RichText'
import TermsSection from '@/pages/legal/pages/term-conditions/components/TermsSection'
import { getTermsData } from '@/pages/legal/pages/term-conditions/data'

// ============================================================================
// INTRODUCTION
// ============================================================================
export default function IntroductionRenderer() {
  const { t } = useTranslation('terms')
  const data = getTermsData(t).introduction
  return (
    <TermsSection id="introduction" title={data.title} icon={data.icon}>
      <div className="text-muted leading-relaxed space-y-4">
        {data.paragraphs.map((para: { content?: string }, idx: number) => (
          <p key={idx}><RichText content={para.content ?? ''} /></p>
        ))}
      </div>
      <CalloutBox type={data.callout.type} title={data.callout.title}>
        <RichText content={data.callout.content} />
      </CalloutBox>
      <div className="text-muted leading-relaxed space-y-4">
        <p>{data.scope.intro}</p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          {data.scope.items.map((item: string, idx: number) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </div>
    </TermsSection>
  )
}
