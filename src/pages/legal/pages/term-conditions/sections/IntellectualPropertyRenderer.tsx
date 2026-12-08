import { useTranslation } from 'react-i18next'
import { BadgeCheck } from 'lucide-react'
import TermsSection from '@/pages/legal/pages/term-conditions/components/TermsSection'
import { getTermsData } from '@/pages/legal/pages/term-conditions/data'

// ============================================================================
// INTELLECTUAL PROPERTY
// ============================================================================
export default function IntellectualPropertyRenderer() {
  const { t } = useTranslation('terms')
  const data = getTermsData(t).intellectualProperty
  const ui = t('ui', { returnObjects: true }) as Record<string, string>
  return (
    <TermsSection id="intellectualProperty" title={data.title} icon={data.icon}>
      <div className="text-muted leading-relaxed space-y-4">
        <p>{data.intro}</p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          {data.protections.map((item: string, idx: number) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </div>
      <div className="bg-ink-soft  p-6 md:p-8 text-paper my-6 relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-5">
            <BadgeCheck className="w-6 h-6 text-sand" />
            <h3 className="text-xl font-medium">{ui.ipTitle}</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.standards.map((item: { label: string; value: string }, idx: number) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-paper/5 border border-sand/30">
                <span className="text-sm text-paper/70">{item.label}</span>
                <span className="text-sm font-medium text-sand">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="text-muted leading-relaxed space-y-4">
        <p>{data.restrictions.intro}</p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          {data.restrictions.items.map((item: string, idx: number) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </div>
    </TermsSection>
  )
}
