import { useTranslation } from 'react-i18next'
import TermsSection from '@/pages/legal/pages/term-conditions/components/TermsSection'
import { getTermsData } from '@/pages/legal/pages/term-conditions/data'

// ============================================================================
// DEFINITIONS
// ============================================================================
export default function DefinitionsRenderer() {
  const { t } = useTranslation('terms')
  const data = getTermsData(t).definitions
  return (
    <TermsSection id="definitions" title={data.title} icon={data.icon}>
      <div className="text-gray-600 leading-relaxed space-y-4">
        <p>{data.intro}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 my-6">
        {data.terms.map((item: any, idx: number) => (
          <div key={idx} className="p-4 bg-[#FAF8F5] rounded-xl border border-gray-100">
            <h4 className="font-bold text-[#1A1A1A] mb-2">{item.term}</h4>
            <p className="text-sm text-gray-600 leading-relaxed">{item.definition}</p>
          </div>
        ))}
      </div>
    </TermsSection>
  )
}
