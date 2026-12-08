import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Section } from '@/shared/ui/Section'

/**
 * Related service: the other active marking product, with its own i18n title
 * and subtitle. Coming-soon media are mentioned only through the existing note.
 */
export default function RelatedServicesSection() {
  const { t } = useTranslation(['tafeta', 'hologram'])

  return (
    <Section
      id="related"
      eyebrow={t('tafeta:ui.relatedEyebrow')}
      title={`${t('tafeta:ui.relatedTitlePre')} ${t('tafeta:ui.relatedTitleHighlight')}`}
      lead={t('tafeta:ui.relatedSubtitle')}
      tone="paper"
    >
      <Link
        to="/services/hologram"
        className="group grid gap-4 border border-line bg-paper p-5 transition-colors duration-200 hover:bg-cream sm:grid-cols-[2.5rem_1fr_auto] sm:items-center md:p-6"
      >
        <span className="inline-flex h-10 w-10 items-center justify-center border border-line bg-cream text-gold-deep">
          <Sparkles aria-hidden="true" className="h-5 w-5" />
        </span>
        <span className="min-w-0">
          <span className="block text-[0.625rem] font-medium uppercase tracking-[0.16em] text-muted">
            {t('hologram:data.subtitle')}
          </span>
          <span className="mt-1 block text-xl tracking-tight transition-colors group-hover:text-gold-deep md:text-2xl">
            {t('hologram:data.title')}
          </span>
          <span className="mt-1 block text-sm leading-relaxed text-muted">
            {t('hologram:data.hero.subtitle')}
          </span>
        </span>
        <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-gold-deep">
          {t('tafeta:ui.learnMore')}
          <ArrowRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
          />
        </span>
      </Link>

      <p className="mt-6 text-sm text-muted">
        {t('tafeta:ui.relatedNotePrefix')}{' '}
        <Link to="/contact" className="u-underline inline-flex min-h-11 items-center font-medium text-gold-deep">
          {t('tafeta:ui.relatedNoteContact')}
        </Link>{' '}
        {t('tafeta:ui.relatedNoteSuffix')}
      </p>
    </Section>
  )
}
