import AboutHeroSection from '@/pages/components/about/company/AboutHeroSection'
import StorySection from '@/pages/components/about/company/StorySection'
import ConvictionSection from '@/pages/components/about/company/ConvictionSection'
import TimelineSection from '@/pages/components/about/company/TimelineSection'
import ImpactSection from '@/pages/components/about/company/ImpactSection'
import PeopleSection from '@/pages/components/about/company/PeopleSection'
import OfficesSection from '@/pages/components/about/company/OfficesSection'
import RecognitionSection from '@/pages/components/about/company/RecognitionSection'
import SupportedBySection from '@/pages/components/about/company/SupportedBySection'
import MediaCoverageSection from '@/pages/components/about/company/MediaCoverageSection'
import AboutContactCtaSection from '@/pages/components/about/company/AboutContactCtaSection'

/**
 * `/about` — statement hero (`AG`) + numbered sections, fixed order, built
 * with `Section`/`Button`. `07` `recognition`+certifications padat, `08`
 * `supported-by` (supporters + investors/backers), `09` `media-coverage` (media), `10`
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
      <RecognitionSection />
      <SupportedBySection />
      <MediaCoverageSection />
      <AboutContactCtaSection />
    </>
  )
}
