import { ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/shared/ui/Button'
import { Section } from '@/shared/ui/Section'

export default function ContactCtaSection() {
  const { t } = useTranslation('home')

  return (
    <Section
      id="contact-cta"
      eyebrow={t('servicesSection.eyebrow')}
      index="05"
      title={t('ctaSection.title')}
      lead={t('servicesSection.ctaDesc')}
      tone="ink"
    >
      <Button
        to="/contact"
        variant="secondary"
        icon={<ArrowRight aria-hidden="true" className="h-5 w-5" />}
      >
        {t('servicesSection.ctaPrimary')}
      </Button>
    </Section>
  )
}
