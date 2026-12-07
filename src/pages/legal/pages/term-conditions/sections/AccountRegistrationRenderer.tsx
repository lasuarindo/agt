import { useTranslation } from 'react-i18next'
import CalloutBox from '@/pages/legal/pages/term-conditions/components/CalloutBox'
import NumberedList from '@/pages/legal/pages/term-conditions/components/NumberedList'
import TermsSection from '@/pages/legal/pages/term-conditions/components/TermsSection'
import { getTermsData } from '@/pages/legal/pages/term-conditions/data'

// ============================================================================
// ACCOUNT REGISTRATION
// ============================================================================
export default function AccountRegistrationRenderer() {
  const { t } = useTranslation('terms')
  const data = getTermsData(t).accountRegistration
  return (
    <TermsSection id="accountRegistration" title={data.title} icon={data.icon}>
      <div className="text-gray-600 leading-relaxed space-y-4">
        <p>{data.intro}</p>
      </div>
      <NumberedList items={data.requirements} />
      <CalloutBox type={data.callout.type as any} title={data.callout.title}>
        <p>{data.callout.content}</p>
      </CalloutBox>
      <div className="text-gray-600 leading-relaxed space-y-4">
        <p>{data.terminationConditions.intro}</p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          {data.terminationConditions.items.map((item: string, idx: number) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </div>
    </TermsSection>
  )
}
