import { useTranslation } from 'react-i18next'
import { getPrivacyData } from '@/pages/legal/pages/privacy-policy/data'
import PolicySection from '@/pages/legal/pages/privacy-policy/components/PolicySection'
import CalloutBox from '@/pages/legal/pages/privacy-policy/components/CalloutBox'
import RichText from '@/pages/legal/pages/privacy-policy/components/RichText'

// ============================================================================
// SECTION RENDERERS
// ============================================================================
export default function IntroductionRenderer() {
  const { t } = useTranslation('privacy')
  const data = getPrivacyData(t).pendahuluan
  return (
    <PolicySection id="pendahuluan" title={data.title} icon={data.icon}>
      <div className="text-muted leading-relaxed space-y-4">
        {data.paragraphs.map((para: { type?: string; items?: string[]; content?: string }, idx: number) => {
          if (para.type === 'list' && para.items) {
            return (
              <ul key={idx} className="list-disc list-inside space-y-2 ml-4">
                {para.items.map((item: string, iIdx: number) => (
                  <li key={iIdx}>{item}</li>
                ))}
              </ul>
            )
          }
          return <p key={idx}><RichText content={para.content || ''} /></p>
        })}
      </div>
      {data.callout && (
        <CalloutBox type={data.callout.type} title={data.callout.title}>
          <RichText content={data.callout.content} />
        </CalloutBox>
      )}
    </PolicySection>
  )
}