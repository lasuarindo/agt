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
      <div className="text-gray-600 leading-relaxed space-y-4">
        <p>{data.intro}</p>
        <ul className="list-disc list-inside space-y-2 ml-4">
          {data.protections.map((item: string, idx: number) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </div>
      <div className="bg-linear-to-br from-[#1A1A1A] to-[#2a2a2a] rounded-2xl p-6 md:p-8 text-white my-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-5">
            <BadgeCheck className="w-6 h-6 text-[#E8D09E]" />
            <h3 className="text-xl font-bold">{ui.ipTitle}</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.standards.map((item: any, idx: number) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10">
                <span className="text-sm text-gray-300">{item.label}</span>
                <span className="text-sm font-bold text-[#E8D09E]">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="text-gray-600 leading-relaxed space-y-4">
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
