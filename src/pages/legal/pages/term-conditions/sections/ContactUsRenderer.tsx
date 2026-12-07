import { useTranslation } from 'react-i18next'
import { Sparkles } from 'lucide-react'
import iconMap from '@/pages/legal/pages/term-conditions/components/IconMap'
import RichText from '@/pages/legal/pages/term-conditions/components/RichText'
import TermsSection from '@/pages/legal/pages/term-conditions/components/TermsSection'
import { getTermsData } from '@/pages/legal/pages/term-conditions/data'

// ============================================================================
// CONTACT US
// ============================================================================
export default function ContactUsRenderer() {
  const { t } = useTranslation('terms')
  const data = getTermsData(t).contactUs
  const typeIcon = (type: string) => iconMap[type === 'email' ? 'Mail' : type === 'phone' ? 'Phone' : 'MapPin']
  return (
    <TermsSection id="contactUs" title={data.title} icon={data.icon}>
      <div className="text-gray-600 leading-relaxed space-y-4">
        <p>{data.intro}</p>
      </div>
      <div className="bg-linear-to-br from-[#1A1A1A] to-[#2a2a2a] rounded-2xl p-6 md:p-8 text-white my-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-5">
            <Sparkles className="w-6 h-6 text-[#E8D09E]" />
            <h3 className="text-xl font-bold">{data.teamTitle}</h3>
          </div>
          <div className="space-y-3">
            {data.contacts.map((contact: any, idx: number) => (
              contact.href ? (
                <a key={idx} href={contact.href} className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors">
                  {typeIcon(contact.type)}
                  <div>
                    <p className="text-xs text-gray-400">{contact.label}</p>
                    <p className="text-sm font-bold text-white">{contact.value}</p>
                  </div>
                </a>
              ) : (
                <div key={idx} className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
                  {typeIcon(contact.type)}
                  <div>
                    <p className="text-xs text-gray-400">{contact.label}</p>
                    <p className="text-sm font-bold text-white">{contact.value}</p>
                  </div>
                </div>
              )
            ))}
          </div>
        </div>
      </div>
      <div className="text-gray-600 leading-relaxed space-y-4">
        <p>
          <RichText content={t('ui.contactSubject', { subject: data.subjectLine })} />
        </p>
      </div>
    </TermsSection>
  )
}
