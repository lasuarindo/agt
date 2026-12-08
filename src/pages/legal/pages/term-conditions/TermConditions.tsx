import HeroTerms from '@/pages/legal/pages/term-conditions/sections/HeroTerms'
import TableOfContents from '@/pages/legal/pages/term-conditions/sections/TableOfContents'
import TermsContent from '@/pages/legal/pages/term-conditions/sections/TermsContent'

/**
 * `/term-condition`: statement hero, then the reading layout with a sticky
 * contents rail. One `.wrap`, one idea per section.
 */
export default function TermsPage() {
  return (
    <>
      <HeroTerms />
      <div className="wrap py-12 md:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <TableOfContents />
          <TermsContent />
        </div>
      </div>
    </>
  )
}
