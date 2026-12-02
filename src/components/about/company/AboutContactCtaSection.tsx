import { ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/ui/Button'
import { Section } from '@/ui/Section'

/**
 * `/about` section 08 `contact-cta` (ink). One idea: one action, consultation.
 * One outlined button to `/contact`. No images.
 */
export default function AboutContactCtaSection() {
  const { t } = useTranslation('home')

  return (
    <Section
      id="contact-cta"
      index="08"
      eyebrow={t('servicesSection.eyebrow')}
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
