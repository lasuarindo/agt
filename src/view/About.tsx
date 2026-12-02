import AboutHeroSection from '@/components/about/company/AboutHeroSection'
import StorySection from '@/components/about/company/StorySection'
import ConvictionSection from '@/components/about/company/ConvictionSection'
import TimelineSection from '@/components/about/company/TimelineSection'
import ImpactSection from '@/components/about/company/ImpactSection'
import PeopleSection from '@/components/about/company/PeopleSection'
import OfficesSection from '@/components/about/company/OfficesSection'
import RecognitionSection from '@/components/about/company/RecognitionSection'
import AboutContactCtaSection from '@/components/about/company/AboutContactCtaSection'

/**
 * `/about` — statement hero (`AG`) + 8 numbered sections in fixed order
 * (`01`–`08`), one idea per screen, built with `Section`/`Button`/`ScrollRail`.
 * Old components under `src/components/about/` are kept on disk untouched as
 * an archive (ADR 0004 pattern); `/about/our-team` and `/about/awards` remain
 * standalone routes linked from sections 05 and 07.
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
      <AboutContactCtaSection />
    </>
  )
}
