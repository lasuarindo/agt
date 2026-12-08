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
      <div className="text-muted leading-relaxed space-y-4">
        <p>{data.intro}</p>
      </div>

      <h3 className="text-xl font-medium text-ink mt-8 mb-4">{ui.cookiesTitle}</h3>

      <div className="space-y-4 my-6">
        {data.types.map((cookie: { type: string; desc: string; required?: boolean }, idx: number) => (
          <div key={idx} className="flex items-start gap-4 p-5 bg-cream  border border-line">
            <div className={`w-10 h-10 flex items-center justify-center shrink-0 ${
              cookie.required 
                ? 'bg-cream text-gold-deep' 
                : 'bg-cream text-gold-deep'
            }`}>
              <Cookie className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-medium text-ink">{cookie.type}</h4>
                {cookie.required && (
                  <span className="text-[10px] font-medium text-gold-deep bg-cream px-2 py-0.5 rounded uppercase">
                    {ui.cookiesRequired}
                  </span>
                )}
              </div>
              <p className="text-sm text-muted leading-relaxed">{cookie.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="text-muted leading-relaxed space-y-4">
        <p>{data.closing}</p>
      </div>
    </PolicySection>
  )
}