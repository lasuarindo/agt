import { useTranslation } from 'react-i18next'
import { Mail, Phone } from 'lucide-react'
import { getPrivacyData } from '@/pages/legal/pages/privacy-policy/data'
import PolicySection from '@/pages/legal/pages/privacy-policy/components/PolicySection'
import CalloutBox from '@/pages/legal/pages/privacy-policy/components/CalloutBox'
import RichText from '@/pages/legal/pages/privacy-policy/components/RichText'
import iconMap from '@/pages/legal/pages/privacy-policy/components/IconMap'

export default function YourRightsRenderer() {
  const { t } = useTranslation('privacy')
  const data = getPrivacyData(t).hakAnda
  return (
    <PolicySection id="hak-anda" title={data.title} icon={data.icon}>
      <div className="text-gray-600 leading-relaxed space-y-4">
        <p><RichText content={data.intro} /></p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
        {data.rights.map((item: any, idx: number) => (
          <div key={idx} className="flex items-start gap-3 p-4 bg-white border border-gray-100 rounded-xl hover:border-[#E8D09E]/40 hover:shadow-sm transition-all">
            <div className="w-10 h-10 bg-[#E8D09E]/20 text-[#8C6F3D] rounded-xl flex items-center justify-center shrink-0">
              {iconMap[item.icon]}
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-[#1A1A1A] text-sm mb-1">{item.title}</h4>
              <p className="text-xs text-gray-600 leading-relaxed">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {data.callout && (
        <CalloutBox type={data.callout.type as any} title={data.callout.title}>
          <RichText content={data.callout.content} />
          {data.callout.contacts && (
            <ul className="list-none mt-3 space-y-2">
              {data.callout.contacts.map((contact: any, idx: number) => (
                <li key={idx} className="flex items-center gap-2">
                  {contact.type === 'email' && <Mail className="w-4 h-4 text-[#8C6F3D]" />}
                  {contact.type === 'phone' && <Phone className="w-4 h-4 text-[#8C6F3D]" />}
                  <a href={contact.href} className="text-[#8C6F3D] font-semibold hover:underline">
                    {contact.value}
                  </a>
                </li>
              ))}
            </ul>
          )}
          {data.callout.responseTime && (
            <p className="mt-3"><RichText content={data.callout.responseTime} /></p>
          )}
        </CalloutBox>
      )}
    </PolicySection>
  )
}