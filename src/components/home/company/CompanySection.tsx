import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { Section } from '@/ui/Section'

export default function CompanySection() {
  const { t } = useTranslation('home')

  return (
    <Section
      id="company"
      eyebrow={t('aboutSection.eyebrow')}
      index="03"
      title={`${t('aboutSection.titleTop')} ${t('aboutSection.titleHighlight')}`}
      lead={t('aboutSection.intro')}
    >
      <div className="grid gap-6 md:grid-cols-2">
        {[
          { title: t('aboutSection.missionTitle'), desc: t('aboutSection.missionDesc') },
          { title: t('aboutSection.visionTitle'), desc: t('aboutSection.visionDesc') },
        ].map((item) => (
          <article key={item.title} className="border-t border-line pt-6">
            <h3 className="text-xl font-medium tracking-tight">{item.title}</h3>
            <p className="mt-3 max-w-[52ch] leading-relaxed text-muted">{item.desc}</p>
          </article>
        ))}
      </div>
      <Link to="/about" className="u-underline mt-10 inline-flex min-h-11 items-center text-sm font-medium text-gold-deep">
        {t('heroVariants.section.ctaSecondary')}
      </Link>
    </Section>
  )
}
