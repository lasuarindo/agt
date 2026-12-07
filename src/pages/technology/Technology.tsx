import HeroTechnology from '@/pages/technology/sections/HeroTechnology'
import CoreTechnologySection from '@/pages/technology/sections/CoreTechnologySection'
import MarkingDevelopmentSection from '@/pages/technology/sections/MarkingDevelopmentSection'
import TechnologyStackSection from '@/pages/technology/sections/TechnologyStackSection'
import VerificationFlowSection from '@/pages/technology/sections/VerificationFlowSection'
import SecurityComplianceSection from '@/pages/technology/sections/SecurityComplianceSection'
import PerformanceMetricsSection from '@/pages/technology/sections/PerformanceMetricsSection'
import IntegrationSection from '@/pages/technology/sections/IntegrationSection'
import FAQSection from '@/pages/technology/sections/FAQSection'

// ============================================================================
// CTA SECTION
// ============================================================================
// function TechnologyCTA() { ... }

// ============================================================================
// MAIN PAGE
// ============================================================================
export default function TechnologyPage() {
  return (
    <>
      <HeroTechnology />
      <CoreTechnologySection />
      <MarkingDevelopmentSection />
      <TechnologyStackSection />
      <VerificationFlowSection />
      <SecurityComplianceSection />
      <PerformanceMetricsSection />
      <IntegrationSection />
      <FAQSection />
    </>
  )
}
