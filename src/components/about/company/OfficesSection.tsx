import { Building2, Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { getOfficesData } from '@/entities/offices'
import { Section } from '@/shared/ui/Section'

/**
 * `/about` section 06 `offices` (cream). One idea: three offices, one reach.
 * `offices` rows: Jakarta, Bandung, Singapore + hours + maps. Real contact
 * data in `src/data/offices.ts` is rendered as-is; nothing is changed.
 * No office photo (client photo, none exists yet); `Building2` icon stands in.
 * See ADR 0010.
 */
export default function OfficesSection() {
  const { t } = useTranslation(['about', 'data/offices'])
  const offices = getOfficesData(t)

  return (
    <Section
      id="offices"
      index="06"
      eyebrow={t('about:office.eyebrow')}
      title={`${t('about:office.titlePre')} ${t('about:office.titleHighlight')}`}
      lead={t('about:office.desc', { city: offices[0]?.city ?? 'Jakarta', country: offices[0]?.countryName ?? 'Indonesia' })}
      tone="cream"
      screens={2}
    >
      <ul className="grid gap-4 md:grid-cols-3 md:gap-6">
        {offices.map((office) => (
          <li key={office.id} className="u-lift flex flex-col rounded-[var(--radius-card)] border border-line bg-paper p-5 md:p-6">
            <div className="mb-4 flex h-24 w-full items-center justify-center overflow-hidden rounded-xl border border-line bg-cream text-gold-deep" aria-hidden="true">
              <Building2 className="h-8 w-8" />
              <MapPin className="h-6 w-6 text-gold" />
            </div>

            <div className="flex items-start gap-3">
              <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-cream text-gold-deep">
                <Building2 className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-gold-deep">{office.label}</p>
                <h3 className="mt-1 text-lg font-normal tracking-tight">{office.city}, {office.countryName}</h3>
              </div>
            </div>

            <address className="mt-4 whitespace-pre-line text-sm not-italic leading-relaxed text-muted">{office.address}</address>
            <p className="mt-2 text-sm leading-relaxed text-muted">{office.description}</p>

            <ul className="mt-4 space-y-1.5 text-sm">
              <li className="flex items-start gap-2">
                <Phone aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-gold" />
                <a href={office.phoneLink} className="inline-flex min-h-11 items-center text-ink hover:text-gold-deep">{office.phoneDisplay}</a>
              </li>
              <li className="flex items-start gap-2">
                <Mail aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-gold" />
                <a href={`mailto:${office.email}`} className="inline-flex min-h-11 items-center break-all text-ink hover:text-gold-deep">{office.email}</a>
              </li>
            </ul>

            <div className="mt-4 rounded-xl border border-line bg-cream p-4">
              <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-muted">
                <Clock aria-hidden="true" className="h-4 w-4 text-gold" />
                {t('about:office.hoursLabel')}
              </p>
              <ul className="mt-2 space-y-1 text-sm">
                {office.operatingHours.map((hour, index) => (
                  <li key={`${office.id}-hour-${index}`} className="flex justify-between gap-4">
                    <span className="text-muted">{hour.day}</span>
                    <span className={hour.isClosed ? 'text-muted' : 'text-ink tabular-nums'}>{hour.hours}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={office.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="u-step mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-card)] border border-line bg-paper px-4 py-2 text-sm font-medium text-ink hover:border-gold hover:bg-cream"
            >
              <MapPin aria-hidden="true" className="h-4 w-4 text-gold-deep" />
              <span>{t('about:office.mapLink')}</span>
              <ExternalLink aria-hidden="true" className="h-3.5 w-3.5 text-muted" />
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}
