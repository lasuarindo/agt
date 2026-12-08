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
      title={t('ctaSection.title')}
      lead={t('servicesSection.ctaDesc')}
      tone="ink-soft"
    >
      <div className="relative overflow-hidden">
        <span
          aria-hidden="true"
          style={{ WebkitTextStroke: '1px var(--color-sand)' }}
          className="pointer-events-none absolute -right-2 -top-28 select-none text-[10rem] font-normal leading-none text-transparent opacity-40 md:-top-36 md:text-[16rem]"
        >
          AG
        </span>
        <div className="relative flex flex-wrap items-center gap-6">
          <Button
            to="/contact"
            variant="secondary"
            icon={<ArrowRight aria-hidden="true" className="h-5 w-5" />}
          >
            {t('servicesSection.ctaPrimary')}
          </Button>
          <span aria-hidden="true" className="h-px flex-1 bg-sand/40" />
        </div>
      </div>
    </Section>
  )
}
