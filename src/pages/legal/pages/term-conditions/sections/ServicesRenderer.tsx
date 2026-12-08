import { useTranslation } from 'react-i18next'
import CalloutBox from '@/pages/legal/pages/term-conditions/components/CalloutBox'
import iconMap from '@/pages/legal/pages/term-conditions/components/IconMap'
import TermsSection from '@/pages/legal/pages/term-conditions/components/TermsSection'
import { getTermsData } from '@/pages/legal/pages/term-conditions/data'

// ============================================================================
// SERVICES
// ============================================================================
export default function ServicesRenderer() {
  const { t } = useTranslation('terms')
  const data = getTermsData(t).services
  return (
    <TermsSection id="services" title={data.title} icon={data.icon}>
      <div className="text-muted leading-relaxed space-y-4">
        <p>{data.intro}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
        {data.items.map((item: { icon: string; title: string; description: string }, idx: number) => (
          <div key={idx} className="flex items-start gap-3 p-4 bg-paper border border-line hover:border-gold transition-all">
            <div className="w-10 h-10 bg-cream text-gold-deep flex items-center justify-center shrink-0">
              {iconMap[item.icon]}
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-ink text-sm mb-1">{item.title}</h4>
              <p className="text-xs text-muted leading-relaxed">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
      <CalloutBox type={data.callout.type} title={data.callout.title}>
        <p>{data.callout.content}</p>
      </CalloutBox>
    </TermsSection>
  )
}
