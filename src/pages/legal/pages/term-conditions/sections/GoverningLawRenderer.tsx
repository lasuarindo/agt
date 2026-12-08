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
      <div className="text-muted leading-relaxed space-y-4">
        {data.paragraphs.map((para: string, idx: number) => (
          <p key={idx}>{para}</p>
        ))}
      </div>
      <div className="bg-ink-soft  p-6 md:p-8 text-paper my-6 relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-5">
            <Scale className="w-6 h-6 text-sand" />
            <h3 className="text-xl font-medium">{ui.regulationsTitle}</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {data.regulations.map((item: string, idx: number) => (
              <div key={idx} className="flex items-center gap-2 p-2.5 bg-paper/5 border border-sand/30">
                <FileCheck className="w-4 h-4 text-sand shrink-0" />
                <span className="text-sm text-paper/70">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </TermsSection>
  )
}
