import HeroCompany from '@/pages/home/sections/HeroCompany'
import SolutionsSection from '@/pages/home/sections/SolutionsSection'
import SecurityLayersSection from '@/pages/home/sections/SecurityLayersSection'
import CompanySection from '@/pages/home/sections/CompanySection'
import TrustSection from '@/pages/home/sections/TrustSection'
import ContactCtaSection from '@/pages/home/sections/ContactCtaSection'

// Catatan: seluruh komponen hero legacy sengaja dipertahankan sebagai arsip dan tidak dihapus.

export default function HomePage() {
  return (
    <>
      <HeroCompany />
      <SolutionsSection />
      <SecurityLayersSection />
      <CompanySection />
      <TrustSection />
      <ContactCtaSection />
    </>
  )
}
