import HeroCompany from '@/pages/components/home/company/HeroCompany'
import SolutionsSection from '@/pages/components/home/company/SolutionsSection'
import SecurityLayersSection from '@/pages/components/home/company/SecurityLayersSection'
import CompanySection from '@/pages/components/home/company/CompanySection'
import TrustSection from '@/pages/components/home/company/TrustSection'
import ContactCtaSection from '@/pages/components/home/company/ContactCtaSection'

// Alternatif hero (ganti <HeroSectionCorporate /> di bawah dengan salah satu ini):
// import HeroSection from '@/pages/components/home/HeroSection'
// import HeroSectionNew from '@/pages/components/home/HeroSectionNew'
// import HeroSectionNew_ from '@/pages/components/home/HeroSectionNew_'
// import HeroSectionNew__ from '@/pages/components/home/HeroSectionNew__'
// import HeroSectionNewFinal from '@/pages/components/home/HeroSectionNewFinal'
// import HeroSectionSimple from '@/pages/components/home/HeroSectionSimple'
// import HeroSectionProposal2020 from '@/pages/components/home/HeroSectionProposal2020'
//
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
