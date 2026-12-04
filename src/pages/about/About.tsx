import AboutHeroSection from '@/pages/about/sections/AboutHeroSection'
import StorySection from '@/pages/about/sections/StorySection'
import ConvictionSection from '@/pages/about/sections/ConvictionSection'
import TimelineSection from '@/pages/about/sections/TimelineSection'
import ImpactSection from '@/pages/about/sections/ImpactSection'
import PeopleSection from '@/pages/about/sections/PeopleSection'
import OfficesSection from '@/pages/about/sections/OfficesSection'
import RecognitionSection from '@/pages/about/sections/RecognitionSection'
import SupportedBySection from '@/pages/about/sections/SupportedBySection'
import MediaCoverageSection from '@/pages/about/sections/MediaCoverageSection'
import AboutContactCtaSection from '@/pages/about/sections/AboutContactCtaSection'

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
