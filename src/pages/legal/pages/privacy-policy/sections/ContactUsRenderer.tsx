import { useTranslation } from 'react-i18next'
import { Sparkles } from 'lucide-react'
import { getPrivacyData } from '@/pages/legal/pages/privacy-policy/data'
import PolicySection from '@/pages/legal/pages/privacy-policy/components/PolicySection'
import RichText from '@/pages/legal/pages/privacy-policy/components/RichText'
import iconMap from '@/pages/legal/pages/privacy-policy/components/IconMap'

export default function ContactUsRenderer() {
  const { t } = useTranslation('privacy')
  const data = getPrivacyData(t).kontakKami
  const ui = t('ui', { returnObjects: true }) as Record<string, string>
  return (
    <PolicySection id="kontak-kami" title={data.title} icon={data.icon}>
      <div className="text-muted leading-relaxed space-y-4">
        <p>{data.intro}</p>
      </div>

      <div className="bg-ink-soft  p-6 md:p-8 text-paper my-6 relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-5">
            <Sparkles className="w-6 h-6 text-sand" />
            <h3 className="text-xl font-medium">{ui.contactTeamTitle}</h3>
          </div>
          <div className="space-y-3">
            {data.contacts.map((contact: { icon: string; label: string; value: string; href?: string | null }, idx: number) => (
              contact.href ? (
                <a key={idx} href={contact.href} className="flex items-center gap-3 p-3 bg-paper/5 border border-sand/30 hover:bg-paper/10 transition-colors">
                  <div className="text-sand shrink-0">{iconMap[contact.icon]}</div>
                  <div>
                    <p className="text-xs text-muted">{contact.label}</p>
                    <p className="text-sm font-medium text-paper">{contact.value}</p>
                  </div>
                </a>
              ) : (
                <div key={idx} className="flex items-center gap-3 p-3 bg-paper/5 border border-sand/30">
                  <div className="text-sand shrink-0">{iconMap[contact.icon]}</div>
                  <div>
                    <p className="text-xs text-muted">{contact.label}</p>
                    <p className="text-sm font-medium text-paper">{contact.value}</p>
                  </div>
                </div>
              )
            ))}
          </div>
        </div>
      </div>

      <div className="text-muted leading-relaxed space-y-4">
        <p><RichText content={data.closing} /></p>
      </div>
    </PolicySection>
  )
}