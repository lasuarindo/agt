import HeroPrivacyPolicy from '@/pages/legal/pages/privacy-policy/sections/HeroPrivacyPolicy'
import TableOfContents from '@/pages/legal/pages/privacy-policy/sections/TableOfContents'
import PrivacyPolicyContent from '@/pages/legal/pages/privacy-policy/sections/PrivacyPolicyContent'

// ============================================================================
// MAIN PAGE
// ============================================================================
export default function PrivacyPolicyPage() {
  return (
    <>
      <HeroPrivacyPolicy />
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <TableOfContents />
          <PrivacyPolicyContent />
        </div>
      </div>
    </>
  )
}
