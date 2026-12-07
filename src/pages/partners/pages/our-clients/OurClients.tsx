import HeroClientsSection from '@/pages/partners/pages/our-clients/sections/HeroClientsSection'
import ClientsGridSection from '@/pages/partners/pages/our-clients/sections/ClientsGridSection'
import AboutJoinUsCTA from '@/shared/ui/AboutJoinUs'

// ============================================================================
// MAIN PAGE
// ============================================================================
export default function OurClientsPage() {
  return (
    <>
      <HeroClientsSection />
      <ClientsGridSection />
      <AboutJoinUsCTA variant="about" />
    </>
  )
}