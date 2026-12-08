import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { ArrowRight } from 'lucide-react'
import { Section } from '@/shared/ui/Section'

interface MarkingOption {
  title: string
  desc: string
}

const OPTION_LINKS = ['/services/hologram', '/services/tafeta']

/**
 * The two active marking services on `/technology`, each a row that leads to
 * its detail page. The list comes from `marking.options`; the route map is the
 * only thing kept in code.
 */
export default function MarkingDevelopmentSection() {
  const { t } = useTranslation('technology')
  const options = t('marking.options', { returnObjects: true }) as MarkingOption[]

  return (
    <Section
      id="marking"
      eyebrow={t('marking.eyebrow')}
      title={`${t('marking.titlePre')} ${t('marking.titleHighlight')} ${t('marking.titlePost')}`.trim()}
      lead={t('marking.subtitle')}
      tone="cream"
    >
      <ul className="border-t border-line">
        {options.map((option, index) => (
          <li key={option.title} className="border-b border-line">
            <Link
              to={OPTION_LINKS[index] ?? '/services'}
              className="group grid gap-4 py-6 md:grid-cols-[4rem_1fr_auto] md:items-baseline md:gap-6"
            >
              <span className="text-xs font-medium tabular-nums tracking-[0.18em] text-gold-deep">
                0{index + 1}
              </span>
              <span className="min-w-0">
                <span className="block text-xl tracking-tight transition-colors group-hover:text-gold-deep md:text-2xl">
                  {option.title}
                </span>
                <span className="mt-2 block max-w-[62ch] text-sm leading-relaxed text-muted md:text-base">
                  {option.desc}
                </span>
              </span>
              <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-gold-deep">
                {t('marking.available')}
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <p className="mt-6 text-sm text-muted">
        {t('marking.notePrefix')}{' '}
        <Link to="/contact" className="u-underline inline-flex min-h-11 items-center font-medium text-gold-deep">
          {t('marking.noteContact')}
        </Link>{' '}
        {t('marking.noteSuffix')}
      </p>
    </Section>
  )
}
