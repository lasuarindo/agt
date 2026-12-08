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
      <div className="text-muted leading-relaxed space-y-4">
        <p>{data.intro}</p>
      </div>
      <div className="bg-ink-soft  p-6 md:p-8 text-paper my-6 relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-5">
            <Sparkles className="w-6 h-6 text-sand" />
            <h3 className="text-xl font-medium">{data.teamTitle}</h3>
          </div>
          <div className="space-y-3">
            {data.contacts.map((contact: { type: string; href?: string | null; label: string; value: string }, idx: number) => (
              contact.href ? (
                <a key={idx} href={contact.href} className="flex items-center gap-3 p-3 bg-paper/5 border border-sand/30 hover:bg-paper/10 transition-colors">
                  {typeIcon(contact.type)}
                  <div>
                    <p className="text-xs text-muted">{contact.label}</p>
                    <p className="text-sm font-medium text-paper">{contact.value}</p>
                  </div>
                </a>
              ) : (
                <div key={idx} className="flex items-center gap-3 p-3 bg-paper/5 border border-sand/30">
                  {typeIcon(contact.type)}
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
        <p>
          <RichText content={t('ui.contactSubject', { subject: data.subjectLine })} />
        </p>
      </div>
    </TermsSection>
  )
}
