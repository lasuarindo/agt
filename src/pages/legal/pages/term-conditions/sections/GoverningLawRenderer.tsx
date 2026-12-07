import { useTranslation } from 'react-i18next'
import { FileCheck, Scale } from 'lucide-react'
import TermsSection from '@/pages/legal/pages/term-conditions/components/TermsSection'
import { getTermsData } from '@/pages/legal/pages/term-conditions/data'

// ============================================================================
// GOVERNING LAW
// ============================================================================
export default function GoverningLawRenderer() {
  const { t } = useTranslation('terms')
  const data = getTermsData(t).governingLaw
  const ui = t('ui', { returnObjects: true }) as Record<string, string>
  return (
    <TermsSection id="governingLaw" title={data.title} icon={data.icon}>
      <div className="text-gray-600 leading-relaxed space-y-4">
        {data.paragraphs.map((para: string, idx: number) => (
          <p key={idx}>{para}</p>
        ))}
      </div>
      <div className="bg-linear-to-br from-[#1A1A1A] to-[#2a2a2a] rounded-2xl p-6 md:p-8 text-white my-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-5">
            <Scale className="w-6 h-6 text-[#E8D09E]" />
            <h3 className="text-xl font-bold">{ui.regulationsTitle}</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {data.regulations.map((item: string, idx: number) => (
              <div key={idx} className="flex items-center gap-2 p-2.5 bg-white/5 rounded-xl border border-white/10">
                <FileCheck className="w-4 h-4 text-[#E8D09E] shrink-0" />
                <span className="text-sm text-gray-300">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </TermsSection>
  )
}
