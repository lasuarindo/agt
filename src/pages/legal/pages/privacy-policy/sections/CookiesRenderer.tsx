import { useTranslation } from 'react-i18next'
import { Cookie } from 'lucide-react'
import { getPrivacyData } from '@/pages/legal/pages/privacy-policy/data'
import PolicySection from '@/pages/legal/pages/privacy-policy/components/PolicySection'

export default function CookiesRenderer() {
  const { t } = useTranslation('privacy')
  const data = getPrivacyData(t).cookies
  const ui = t('ui', { returnObjects: true }) as Record<string, string>
  return (
    <PolicySection id="cookies" title={data.title} icon={data.icon}>
      <div className="text-gray-600 leading-relaxed space-y-4">
        <p>{data.intro}</p>
      </div>

      <h3 className="text-xl font-bold text-[#1A1A1A] mt-8 mb-4">{ui.cookiesTitle}</h3>

      <div className="space-y-4 my-6">
        {data.types.map((cookie: any, idx: number) => (
          <div key={idx} className="flex items-start gap-4 p-5 bg-[#FAF8F5] rounded-2xl border border-gray-100">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
              cookie.required 
                ? 'bg-emerald-100 text-emerald-600' 
                : 'bg-[#E8D09E]/20 text-[#8C6F3D]'
            }`}>
              <Cookie className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-bold text-[#1A1A1A]">{cookie.type}</h4>
                {cookie.required && (
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded uppercase">
                    {ui.cookiesRequired}
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">{cookie.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="text-gray-600 leading-relaxed space-y-4">
        <p>{data.closing}</p>
      </div>
    </PolicySection>
  )
}