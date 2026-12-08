import { useTranslation } from 'react-i18next'
import { getPrivacyData } from '@/pages/legal/pages/privacy-policy/data'
import PolicySection from '@/pages/legal/pages/privacy-policy/components/PolicySection'
import CalloutBox from '@/pages/legal/pages/privacy-policy/components/CalloutBox'
import RichText from '@/pages/legal/pages/privacy-policy/components/RichText'

export default function MinorsRenderer() {
  const { t } = useTranslation('privacy')
  const data = getPrivacyData(t).anakDiBawahUmur
  return (
    <PolicySection id="anak-di-bawah-umur" title={data.title} icon={data.icon}>
      <div className="text-muted leading-relaxed space-y-4">
        {data.paragraphs.map((para: { content: string }, idx: number) => (
          <p key={idx}><RichText content={para.content} /></p>
        ))}
      </div>
      {data.callout && (
        <CalloutBox type={data.callout.type} title={data.callout.title}>
          <RichText content={data.callout.content} />
        </CalloutBox>
      )}
    </PolicySection>
  )
}