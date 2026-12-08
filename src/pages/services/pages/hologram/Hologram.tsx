import { useTranslation } from 'react-i18next'
import type { ServiceData } from '@/pages/services/pages/hologram/types'
import BenefitsSection from '@/pages/services/pages/hologram/sections/BenefitsSection'
import CustomSolutionSection from '@/pages/services/pages/hologram/sections/CustomSolutionSection'
import FAQDetailSection from '@/pages/services/pages/hologram/sections/FAQDetailSection'
import FeaturesSection from '@/pages/services/pages/hologram/sections/FeaturesSection'
import GallerySection from '@/pages/services/pages/hologram/sections/GallerySection'
import HeroDetailSection from '@/pages/services/pages/hologram/sections/HeroDetailSection'
import ImplementationSection from '@/pages/services/pages/hologram/sections/ImplementationSection'
import OverviewSection from '@/pages/services/pages/hologram/sections/OverviewSection'
import PricingSection from '@/pages/services/pages/hologram/sections/PricingSection'
import RelatedServicesSection from '@/pages/services/pages/hologram/sections/RelatedServicesSection'
import SpecificationsSection from '@/pages/services/pages/hologram/sections/SpecificationsSection'
import UseCasesSection from '@/pages/services/pages/hologram/sections/UseCasesSection'

// ============================================================================
// MAIN PAGE
// ============================================================================
export default function ServiceHologramDetailPage() {
  const { t } = useTranslation('hologram')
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
