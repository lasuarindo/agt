import AboutHeroSection from '@/pages/components/about/company/AboutHeroSection'
import StorySection from '@/pages/components/about/company/StorySection'
import ConvictionSection from '@/pages/components/about/company/ConvictionSection'
import TimelineSection from '@/pages/components/about/company/TimelineSection'
import ImpactSection from '@/pages/components/about/company/ImpactSection'
import PeopleSection from '@/pages/components/about/company/PeopleSection'
import OfficesSection from '@/pages/components/about/company/OfficesSection'
import PenghargaanSection from '@/pages/components/about/company/PenghargaanSection'
import DidukungSection from '@/pages/components/about/company/DidukungSection'
import DiliputSection from '@/pages/components/about/company/DiliputSection'
import AboutContactCtaSection from '@/pages/components/about/company/AboutContactCtaSection'

/**
 * `/about` — statement hero (`AG`) + numbered sections, fixed order, built
 * with `Section`/`Button`. `07` `penghargaan`+sertifikasi padat, `08`
 * `didukung` (supporters + investors/backers), `09` `diliput` (media), `10`
 * `contact-cta`. `03` timeline interactive (`lasuarindo` format, ADR 0011).
 * `/about/our-team` + `/about/awards` standalone; linked from `05` + `07`.
 * Old `src/components/about/*` kept on disk untouched (ADR 0004 pattern).
 */
export default function AboutPage() {
  return (
    <>
      <AboutHeroSection />
      <StorySection />
      <ConvictionSection />
      <TimelineSection />
      <ImpactSection />
      <PeopleSection />
      <OfficesSection />
      <PenghargaanSection />
      <DidukungSection />
      <DiliputSection />
      <AboutContactCtaSection />
    </>
  )
}
