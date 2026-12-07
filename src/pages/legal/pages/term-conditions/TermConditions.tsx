import HeroTerms from '@/pages/legal/pages/term-conditions/sections/HeroTerms'
import TableOfContents from '@/pages/legal/pages/term-conditions/sections/TableOfContents'
import TermsContent from '@/pages/legal/pages/term-conditions/sections/TermsContent'

// ============================================================================
// MAIN PAGE
// ============================================================================
export default function TermsPage() {
  return (
    <>
      <HeroTerms />
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <TableOfContents />
          <TermsContent />
        </div>
      </div>
    </>
  )
}
