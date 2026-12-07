import { ArrowUpRight, MapPin, Phone } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { getOfficesData } from '@/entities/offices'
import { Section } from '@/shared/ui/Section'

/** Home section 05 `offices`: the three real offices as one contact ledger. */
export default function OfficesSection() {
  const { t } = useTranslation(['home', 'data/offices'])
  const offices = getOfficesData(t)

  return (
    <Section
      id="offices"
      eyebrow={t('home:officesSection.eyebrow')}
      title={`${t('home:officesSection.titlePre')} ${t('home:officesSection.titleHighlight')}`}
      lead={t('home:officesSection.lead')}
    >
      <ol className="grid border-t border-line md:grid-cols-3">
        {offices.map((office, position) => (
          <li
            key={office.id}
            className="flex flex-col border-b border-line py-6 last:border-b-0 md:border-b-0 md:border-l md:px-6 md:first:border-l-0 md:first:pl-0 md:last:pr-0"
          >
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-xs font-medium tabular-nums tracking-[0.18em] text-gold-deep">
                0{position + 1}
              </span>
              <span className="text-[0.625rem] uppercase tracking-[0.18em] text-muted">
                {office.countryName}
              </span>
            </div>

            <h3 className="mt-2 text-2xl font-normal tracking-tight md:text-3xl">{office.city}</h3>

            <address className="mt-3 whitespace-pre-line text-sm not-italic leading-relaxed text-muted">
              {office.address}
            </address>

            <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-1 pt-5 text-sm">
              <a href={office.phoneLink} className="inline-flex min-h-11 items-center gap-2 hover:text-gold-deep">
                <Phone aria-hidden="true" className="h-4 w-4 text-gold" />
                {office.phoneDisplay}
              </a>
              <a
                href={office.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="u-underline inline-flex min-h-11 items-center gap-2 text-gold-deep"
              >
                <MapPin aria-hidden="true" className="h-4 w-4" />
                {t('home:officesSection.mapLink')}
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
