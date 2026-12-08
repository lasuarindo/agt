import { ArrowRight, Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { getOfficesData } from '@/entities/offices'
import { Section } from '@/shared/ui/Section'

/**
 * `/about` section `offices` (cream). One idea: three offices, one reach.
 * Jakarta, Bandung, Singapore + hours + maps. Real contact data is rendered
 * as-is. No office photo (client photo, none exists yet). See ADR 0010.
 */
export default function OfficesSection() {
  const { t } = useTranslation(['about', 'data/offices'])
  const offices = getOfficesData(t)

  return (
    <Section
      id="offices"
      rule="short"
      eyebrow={t('about:office.eyebrow')}
      title={`${t('about:office.titlePre')} ${t('about:office.titleHighlight')}`}
      lead={t('about:office.desc', { city: offices[0]?.city ?? 'Jakarta', country: offices[0]?.countryName ?? 'Indonesia' })}
      tone="cream"
    >
      <ul className="border-t border-line">
        {offices.map((office) => (
          <li key={office.id} className="group relative -mx-4 px-4 md:-mx-6 md:px-6">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 inset-y-2 bg-paper opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />

            <div className="relative grid gap-5 border-b border-line py-8 md:grid-cols-[13rem_1fr_15rem] md:gap-0 md:py-10">
              <div className="min-w-0 md:pr-8">
                <div className="flex items-center gap-3">
                  <h3 className="text-3xl font-normal tracking-tight md:text-4xl">{office.city}</h3>
                  <span className="inline-flex h-6 items-center border border-line bg-paper px-1.5 text-[0.625rem] font-medium tracking-[0.12em] text-gold-deep">
                    {office.country}
                  </span>
                </div>
                <p className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-gold-deep">
                  {office.label}
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-muted">{office.countryName}</p>
                <span
                  aria-hidden="true"
                  className="mt-5 block h-px w-8 bg-gold transition-all duration-300 group-hover:w-14"
                />
              </div>

              <div className="min-w-0 space-y-3 md:border-l md:border-line md:px-8">
                <address className="whitespace-pre-line text-sm not-italic leading-relaxed text-ink">
                  {office.address}
                </address>
                <p className="max-w-[48ch] text-sm leading-relaxed text-muted">{office.description}</p>
                <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
                  <a href={office.phoneLink} className="inline-flex min-h-11 items-center gap-2 hover:text-gold-deep">
                    <Phone aria-hidden="true" className="h-4 w-4 text-gold" />
                    {office.phoneDisplay}
                  </a>
                  <a href={`mailto:${office.email}`} className="inline-flex min-h-11 items-center gap-2 break-all hover:text-gold-deep">
                    <Mail aria-hidden="true" className="h-4 w-4 text-gold" />
                    {office.email}
                  </a>
                </div>
              </div>

              <div className="flex flex-col gap-4 md:border-l md:border-line md:pl-8">
                <div>
                  <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-muted">
                    <Clock aria-hidden="true" className="h-4 w-4 text-gold" />
                    {t('about:office.hoursLabel')}
                  </p>
                  <ul className="mt-2 space-y-1 text-sm">
                    {office.operatingHours.map((hour, index) => (
                      <li key={`${office.id}-hour-${index}`} className="flex items-baseline justify-between gap-3">
                        <span className="min-w-0 text-muted">{hour.day}</span>
                        <span className={`shrink-0 whitespace-nowrap ${hour.isClosed ? 'text-muted' : 'text-ink tabular-nums'}`}>{hour.hours}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={office.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="u-step inline-flex min-h-11 items-center justify-center gap-2 border border-line bg-paper px-4 py-2 text-center text-sm font-medium leading-snug text-ink hover:border-gold hover:bg-cream"
                >
                  <MapPin aria-hidden="true" className="h-4 w-4 text-gold-deep" />
                  {t('about:office.mapLink')}
                  <ExternalLink aria-hidden="true" className="h-3.5 w-3.5 text-muted" />
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <Link
        to="/about/offices"
        className="u-underline mt-10 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-gold-deep"
      >
        {t('about:office.viewAll')}
        <ArrowRight aria-hidden="true" className="h-4 w-4" />
      </Link>
    </Section>
  )
}
