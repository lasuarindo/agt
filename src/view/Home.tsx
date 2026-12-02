import HeroCompany from '@/components/home/company/HeroCompany'
import SolutionsSection from '@/components/home/company/SolutionsSection'
import SecurityLayersSection from '@/components/home/company/SecurityLayersSection'
import CompanySection from '@/components/home/company/CompanySection'
import TrustSection from '@/components/home/company/TrustSection'
import ContactCtaSection from '@/components/home/company/ContactCtaSection'

// Alternatif hero (ganti <HeroSectionCorporate /> di bawah dengan salah satu ini):
// import HeroSection from '@/components/home/HeroSection'
// import HeroSectionNew from '@/components/home/HeroSectionNew'
// import HeroSectionNew_ from '@/components/home/HeroSectionNew_'
// import HeroSectionNew__ from '@/components/home/HeroSectionNew__'
// import HeroSectionNewFinal from '@/components/home/HeroSectionNewFinal'
// import HeroSectionSimple from '@/components/home/HeroSectionSimple'
// import HeroSectionProposal2020 from '@/components/home/HeroSectionProposal2020'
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
