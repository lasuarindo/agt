import { useTranslation } from 'react-i18next'
import { getInvestorsData } from '@/entities/investors'
import { Section } from '@/shared/ui/Section'
import { LogoWall, type LogoMark } from '@/pages/about/components/LogoWall'

/**
 * `/about` section 09 `backed-by` (paper). One idea: backed by.
 * Investor and backer marks only; strategic partners stay in `supported-by`.
 */
export default function BackedBySection() {
  const { t } = useTranslation(['overview', 'about', 'data/investors'])
  const investors = getInvestorsData(t)

  const marks: LogoMark[] = investors.map((investor) => ({
    id: investor.id,
    name: investor.name,
    logo: investor.logo,
    meta: investor.tagline,
  }))

  return (
    <Section
      id="backed-by"
      rule="short"
      eyebrow={t('overview:investors.badge')}
      title={t('about:backedByTitle')}
      lead={t('overview:investors.descWith')}
      tone="paper"
    >
      <LogoWall
        marks={marks}
        comingSoon={t('about:logoWall.comingSoon')}
        cta={{
          label: t('about:logoWall.investor'),
          hint: t('overview:investors.ctaButton'),
          to: '/contact',
        }}
      />
    </Section>
  )
}
