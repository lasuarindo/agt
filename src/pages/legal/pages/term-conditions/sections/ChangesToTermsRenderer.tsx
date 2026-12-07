import { useTranslation } from 'react-i18next'
import CalloutBox from '@/pages/legal/pages/term-conditions/components/CalloutBox'
import NumberedList from '@/pages/legal/pages/term-conditions/components/NumberedList'
import TermsSection from '@/pages/legal/pages/term-conditions/components/TermsSection'
import { getTermsData } from '@/pages/legal/pages/term-conditions/data'

// ============================================================================
// CHANGES TO TERMS
// ============================================================================
export default function ChangesToTermsRenderer() {
  const { t } = useTranslation('terms')
  const data = getTermsData(t).changesToTerms
  return (
    <TermsSection id="changesToTerms" title={data.title} icon={data.icon}>
      <div className="text-gray-600 leading-relaxed space-y-4">
        <p>{data.intro}</p>
      </div>
      <NumberedList items={data.procedures} />
      <CalloutBox type={data.callout.type as any} title={data.callout.title}>
        <p>{data.callout.content}</p>
      </CalloutBox>
      <div className="text-gray-600 leading-relaxed space-y-4">
        <p>{data.closing}</p>
      </div>
    </TermsSection>
  )
}
