import { useTranslation } from 'react-i18next'
import type { ServiceData } from '@/pages/services/pages/tafeta/types'
import BenefitsSection from '@/pages/services/pages/tafeta/sections/BenefitsSection'
import CustomSolutionSection from '@/pages/services/pages/tafeta/sections/CustomSolutionSection'
import FAQDetailSection from '@/pages/services/pages/tafeta/sections/FAQDetailSection'
import FeaturesSection from '@/pages/services/pages/tafeta/sections/FeaturesSection'
import GallerySection from '@/pages/services/pages/tafeta/sections/GallerySection'
import HeroDetailSection from '@/pages/services/pages/tafeta/sections/HeroDetailSection'
import ImplementationSection from '@/pages/services/pages/tafeta/sections/ImplementationSection'
import OverviewSection from '@/pages/services/pages/tafeta/sections/OverviewSection'
import PricingSection from '@/pages/services/pages/tafeta/sections/PricingSection'
import RelatedServicesSection from '@/pages/services/pages/tafeta/sections/RelatedServicesSection'
import SpecificationsSection from '@/pages/services/pages/tafeta/sections/SpecificationsSection'
import UseCasesSection from '@/pages/services/pages/tafeta/sections/UseCasesSection'

// ============================================================================
// MAIN PAGE
// ============================================================================
export default function ServiceTafetaDetailPage() {
  const { t } = useTranslation('tafeta')
  const data = t('data', { returnObjects: true }) as unknown as ServiceData

  return (
    <>
      <HeroDetailSection data={data} />
      <OverviewSection data={data} />
      <FeaturesSection data={data} />
      <SpecificationsSection data={data} />
      <ImplementationSection data={data} />
      <UseCasesSection data={data} />
      <BenefitsSection data={data} />
      <GallerySection data={data} />
      <PricingSection data={data} />
      <CustomSolutionSection data={data} />
      <FAQDetailSection data={data} />
      <RelatedServicesSection />
    </>
  )
}
