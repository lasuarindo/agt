import HeroServices from '@/pages/services/sections/HeroServices'
import ServicesOverview from '@/pages/services/sections/ServicesOverview'
import HologramDetail from '@/pages/services/sections/HologramDetail'
import TafetaLabelDetail from '@/pages/services/sections/TafetaLabelDetail'
import CustomerFeaturesSection from '@/pages/services/sections/CustomerFeaturesSection'
import ProcessSection from '@/pages/services/sections/ProcessSection'
import FAQSection from '@/pages/services/sections/FAQSection'

// ============================================================================
// MAIN PAGE
// ============================================================================
export default function ServicesPage() {
  return (
    <>
      <HeroServices />
      <ServicesOverview />
      <HologramDetail />
      <TafetaLabelDetail />
      <CustomerFeaturesSection />
      <ProcessSection />
      <FAQSection />
    </>
  )
}
