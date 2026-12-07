import AboutJoinUsCTA from '@/shared/ui/AboutJoinUs'
import HeroPartner from '@/pages/partners/sections/HeroPartnerSection'
import ClientsSection from '@/pages/partners/sections/ClientsSection'
import InvestorsSection from '@/pages/partners/sections/InvestorsSection'
import { SupportersSimpleOverviewSection } from '@/pages/partners/sections/OverviewSupportersSection'
import { MediaCoverageSimpleOverviewSection } from '@/pages/partners/sections/OverviewMediaCoverageSection'

// ============================================================================
// MAIN PAGE
// ============================================================================
export default function PartnersPage() {
  return (
    <>
      <HeroPartner />
      <SupportersSimpleOverviewSection />
      <ClientsSection />
      <InvestorsSection />
      <MediaCoverageSimpleOverviewSection />
      <AboutJoinUsCTA />
    </>
  )
}
