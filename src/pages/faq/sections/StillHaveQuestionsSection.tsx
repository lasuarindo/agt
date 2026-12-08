import { ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/shared/ui/Button'
import { Section } from '@/shared/ui/Section'

/** Closing help band: one action, contact the team. */
export default function StillHaveQuestionsSection() {
  const { t } = useTranslation('faq')

  return (
    <Section
      id="still-questions"
      eyebrow={t('still.eyebrow')}
      title={`${t('still.titlePre')} ${t('still.titleHighlight')}`}
      lead={t('still.subtitle')}
      tone="cream"
    >
      <Button to="/contact" icon={<ArrowRight aria-hidden="true" className="h-5 w-5" />}>
        {t('still.cta')}
      </Button>
      <p className="mt-4 text-sm text-muted">
        {t('still.notePre')}{' '}
        <span className="font-medium text-gold-deep">{t('still.noteHighlight')}</span>{' '}
        {t('still.noteSuffix')}
      </p>
    </Section>
  )
}
