import AboutHeroSection from '@/pages/about/sections/AboutHeroSection'
import StorySection from '@/pages/about/sections/StorySection'
import ConvictionSection from '@/pages/about/sections/ConvictionSection'
import TimelineSection from '@/pages/about/sections/TimelineSection'
import ImpactSection from '@/pages/about/sections/ImpactSection'
import PeopleSection from '@/pages/about/sections/PeopleSection'
import OfficesSection from '@/pages/about/sections/OfficesSection'
import RecognitionSection from '@/pages/about/sections/RecognitionSection'
import SupportedBySection from '@/pages/about/sections/SupportedBySection'
import BackedBySection from '@/pages/about/sections/BackedBySection'
import MediaCoverageSection from '@/pages/about/sections/MediaCoverageSection'
import AboutContactCtaSection from '@/pages/about/sections/AboutContactCtaSection'

/**
 * `/about` - statement hero (`AG`) plus the fixed sections. No section serials
 * or part markers are rendered; tone and layout contrast carry the grouping.
 * Timeline is interactive; `/about/our-team` and `/about/awards` are standalone
 * routes linked from people and recognition. Old `src/components/about/*`
 * kept on disk untouched (ADR 0004 pattern).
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
      <BackedBySection />
      <MediaCoverageSection />
      <AboutContactCtaSection />
    </>
  )
}
