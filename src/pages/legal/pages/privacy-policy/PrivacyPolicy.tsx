import HeroPrivacyPolicy from '@/pages/legal/pages/privacy-policy/sections/HeroPrivacyPolicy'
import TableOfContents from '@/pages/legal/pages/privacy-policy/sections/TableOfContents'
import PrivacyPolicyContent from '@/pages/legal/pages/privacy-policy/sections/PrivacyPolicyContent'

/**
 * `/privacy-policy`: statement hero, then the reading layout with a sticky
 * contents rail. One `.wrap`, one idea per section.
 */
export default function PrivacyPolicyPage() {
  return (
    <>
      <HeroPrivacyPolicy />
      <div className="wrap py-12 md:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <TableOfContents />
          <PrivacyPolicyContent />
        </div>
      </div>
    </>
  )
}
