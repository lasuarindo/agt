import HeroCompany from '@/pages/home/sections/HeroCompany'
import SolutionsSection from '@/pages/home/sections/SolutionsSection'
import SecurityLayersSection from '@/pages/home/sections/SecurityLayersSection'
import CompanySection from '@/pages/home/sections/CompanySection'
import TrustSection from '@/pages/home/sections/TrustSection'
import OfficesSection from '@/pages/home/sections/OfficesSection'
import ContactCtaSection from '@/pages/home/sections/ContactCtaSection'
import { FactTicker } from '@/pages/home/components/FactTicker'

// Catatan: seluruh komponen hero legacy sengaja dipertahankan sebagai arsip dan tidak dihapus.

export default function HomePage() {
  return (
    <div className="relative">
      <HeroCompany />
      <FactTicker />
      <SolutionsSection />
      <SecurityLayersSection />
      <CompanySection />
      <TrustSection />
      <OfficesSection />
      <ContactCtaSection />
    </div>
  )
}
