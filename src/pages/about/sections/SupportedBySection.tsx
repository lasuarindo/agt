import { useTranslation } from 'react-i18next'
import { getSupportersData } from '@/entities/supporters'
import { Section } from '@/shared/ui/Section'
import { LogoWall, type LogoMark } from '@/pages/about/components/LogoWall'

/**
 * `/about` section 08 `supported-by` (cream). One idea: supported by.
 * Strategic partners only; investors and backers have their own section.
 */
export default function SupportedBySection() {
  const { t } = useTranslation(['overview', 'data/supporters'])
  const supporters = getSupportersData(t)

  const marks: LogoMark[] = supporters.map((supporter) => ({
    id: supporter.id,
    name: supporter.name,
    logo: supporter.logo,
    meta: supporter.tagline,
  }))

  return (
    <Section
      id="supported-by"
      rule="short"
      eyebrow={t('overview:supporters.eyebrow')}
      title={t('overview:supporters.title')}
      tone="cream"
    >
      <LogoWall
        marks={marks}
        comingSoon={t('about:logoWall.comingSoon')}
        cta={{
          label: t('about:logoWall.supporter'),
          hint: t('overview:investors.ctaButton'),
          to: '/contact',
        }}
      />
    </Section>
  )
}
