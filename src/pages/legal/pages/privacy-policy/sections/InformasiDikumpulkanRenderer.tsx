import { useTranslation } from 'react-i18next'
import { getPrivacyData } from '@/pages/legal/pages/privacy-policy/data'
import PolicySection from '@/pages/legal/pages/privacy-policy/components/PolicySection'
import CalloutBox from '@/pages/legal/pages/privacy-policy/components/CalloutBox'
import DataList from '@/pages/legal/pages/privacy-policy/components/DataList'
import RichText from '@/pages/legal/pages/privacy-policy/components/RichText'
import iconMap from '@/pages/legal/pages/privacy-policy/components/IconMap'

export default function InformasiDikumpulkanRenderer() {
  const { t } = useTranslation('privacy')
  const data = getPrivacyData(t).informasiYangDikumpulkan
  return (
    <PolicySection id="informasi-yang-dikumpulkan" title={data.title} icon={data.icon}>
      <div className="text-gray-600 leading-relaxed space-y-4">
        <p>{data.intro}</p>
      </div>

      {data.categories.map((category: any, catIdx: number) => (
        <div key={catIdx}>
          <h3 className="text-xl font-bold text-[#1A1A1A] mt-8 mb-4 flex items-center gap-2">
            {iconMap[category.icon]}
            {category.title}
          </h3>
          <DataList items={category.items} />
        </div>
      ))}

      {data.callout && (
        <CalloutBox type={data.callout.type as any} title={data.callout.title}>
          <RichText content={data.callout.content} />
        </CalloutBox>
      )}
    </PolicySection>
  )
}