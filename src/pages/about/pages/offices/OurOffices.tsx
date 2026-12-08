import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import type { TFunction } from 'i18next'
import {
  ArrowUpRight,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import type { OfficeProps, SocialMedia } from '@/entities/offices'
import { getOfficesData, getSocialIcon } from '@/entities/offices'
import { PageHero } from '@/shared/ui/PageHero'
import { Section } from '@/shared/ui/Section'

const DAY_KEYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'] as const
const getCurrentDay = (t: TFunction) => t(`contact:days.${DAY_KEYS[new Date().getDay()]}`)

function SocialLinks({ office }: { office: OfficeProps }) {
  if (!office.socialMedia?.length) return null

  return (
    <ul className="flex flex-wrap gap-2">
      {office.socialMedia.map((social: SocialMedia, index: number) => {
        const Icon = getSocialIcon(social.platform)
        return (
          <li key={`${office.id}-social-${index}`}>
            <a
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 border border-line bg-paper px-3 text-xs text-muted transition-colors hover:border-gold hover:text-ink"
            >
              <Icon aria-hidden="true" className="h-3.5 w-3.5 text-gold-deep" />
              {social.label || social.username}
            </a>
          </li>
        )
      })}
    </ul>
  )
}

function OfficeRecord({ office, tone }: { office: OfficeProps; tone: 'paper' | 'cream' }) {
  const { t } = useTranslation(['about', 'contact', 'data/offices'])
  const currentDay = getCurrentDay(t)

  return (
    <Section
      id={office.id}
      eyebrow={`${office.label} / ${office.countryName}`}
      title={office.city}
      lead={office.description}
      tone={tone}
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:gap-10">
        {/* Address and channels */}
        <div className="flex flex-col border border-line bg-paper p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
            <p className="flex items-center gap-2 text-[0.625rem] font-medium uppercase tracking-[0.16em] text-gold-deep">
              <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
              {t('about:office.addressLabel')}
            </p>
            <span className="text-[0.625rem] uppercase tracking-[0.14em] text-muted">
              {t(`contact:officeSelect.type.${office.type}`)}
            </span>
          </div>

          <address className="mt-5 whitespace-pre-line text-base not-italic leading-relaxed md:text-lg">
            {office.address}
          </address>

          <dl className="mt-6 space-y-1 border-t border-line pt-4 text-sm">
            <div className="flex items-center gap-2">
              <dt className="sr-only">{t('about:office.phoneLabel')}</dt>
              <Phone aria-hidden="true" className="h-4 w-4 shrink-0 text-gold" />
              <dd>
                <a href={office.phoneLink} className="inline-flex min-h-11 items-center hover:text-gold-deep">
                  {office.phoneDisplay}
                </a>
              </dd>
            </div>
            <div className="flex items-center gap-2">
              <dt className="sr-only">{t('about:office.emailLabel')}</dt>
              <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-gold" />
              <dd className="min-w-0">
                <a
                  href={`mailto:${office.email}`}
                  className="inline-flex min-h-11 items-center break-all hover:text-gold-deep"
                >
                  {office.email}
                </a>
              </dd>
            </div>
          </dl>

          <a
            href={office.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="u-step mt-auto inline-flex min-h-11 items-center justify-center gap-2 border border-line bg-cream px-4 py-2 text-sm font-medium text-ink hover:border-gold hover:bg-paper"
          >
            <MapPin aria-hidden="true" className="h-4 w-4 text-gold-deep" />
            {t('about:office.mapLink')}
            <ExternalLink aria-hidden="true" className="h-3.5 w-3.5 text-muted" />
          </a>
        </div>

        {/* Hours, holidays, social */}
        <div className="flex flex-col gap-6">
          <div className="border border-line bg-paper p-6">
            <div className="flex items-start gap-3 border-b border-line pb-4">
              <Clock aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" />
              <div>
                <h3 className="text-lg tracking-tight">{t('about:office.hoursLabel')}</h3>
                {office.timezone && (
                  <p className="mt-0.5 text-xs uppercase tracking-[0.14em] text-muted">{office.timezone}</p>
                )}
              </div>
            </div>

            <ul className="divide-y divide-line text-sm">
              {office.operatingHours.map((item, index) => {
                const isToday = item.day.toLowerCase().includes(currentDay.toLowerCase())
                return (
                  <li
                    key={`${office.id}-hour-${index}`}
                    className={`flex items-baseline justify-between gap-3 py-2.5 ${isToday ? 'text-ink' : 'text-muted'}`}
                  >
                    <span className="flex items-center gap-2">
                      {item.day}
                      {isToday && (
                        <span className="inline-flex h-5 items-center border border-gold px-1.5 text-[0.625rem] font-medium uppercase tracking-[0.12em] text-gold-deep">
                          {t('contact:detail.today')}
                        </span>
                      )}
                    </span>
                    <span
                      className={`shrink-0 whitespace-nowrap tabular-nums ${item.isClosed ? 'text-muted' : 'text-ink'}`}
                    >
                      {item.hours}
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="border border-line bg-paper p-6">
            <h3 className="border-b border-line pb-4 text-lg tracking-tight">
              {t('contact:detail.holidaysTitle')}
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              {office.holidays.map((holiday, index) => (
                <li key={`${office.id}-holiday-${index}`} className="flex items-start gap-2">
                  <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-gold" />
                  {holiday}
                </li>
              ))}
            </ul>
            {office.notes && (
              <p className="mt-4 border-t border-line pt-4 text-xs leading-relaxed text-muted">
                {office.notes}
              </p>
            )}
          </div>

          {office.socialMedia?.length ? (
            <div className="border border-line bg-paper p-6">
              <h3 className="text-[0.625rem] font-medium uppercase tracking-[0.16em] text-gold-deep">
                {t('contact:social.title', { city: office.city })}
              </h3>
              <div className="mt-3">
                <SocialLinks office={office} />
              </div>
            </div>
          ) : null}
        </div>
      </div>

      {/* Visit */}
      <div className="mt-6 flex flex-col gap-4 border border-line bg-ink-soft p-5 text-paper sm:flex-row sm:items-center sm:justify-between md:p-6">
        <div className="max-w-[60ch]">
          <p className="text-[0.625rem] font-medium uppercase tracking-[0.16em] text-sand">
            {t('contact:detail.visitTitle')}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-paper/70">
            {t('contact:detail.visitDesc', { city: office.city })}
          </p>
        </div>
        <a
          href={`mailto:${office.email}?subject=${encodeURIComponent(t('contact:detail.visitTitle'))}%20${office.city}`}
          className="u-step inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-[var(--radius-card)] border border-paper/30 px-6 py-3 text-sm font-medium text-paper hover:border-gold hover:bg-paper/5"
        >
          <Send aria-hidden="true" className="h-4 w-4 text-gold" />
          {t('contact:detail.visitCta')}
        </a>
      </div>
    </Section>
  )
}

/**
 * `/about/offices`: the full office directory, one section per city with
 * address, channels, hours, holidays, social and the visit action. Reached
 * from `/about` and `/contact`; the entity is the only data source.
 */
export default function OurOfficesPage() {
  const { t } = useTranslation(['about', 'data/offices'])
  const offices = getOfficesData(t)
  const hq = offices[0]

  return (
    <>
      <PageHero
        id="offices-hero"
        eyebrow={t('about:office.eyebrow')}
        title={
          <>
            {t('about:office.titlePre')}{' '}
            <span className="text-gold-deep">{t('about:office.titleHighlight')}</span>
          </>
        }
        lead={
          hq
            ? t('about:office.desc', { city: hq.city, country: hq.countryName })
            : undefined
        }
        facts={offices.map((office) => ({ value: office.city, label: office.countryName }))}
      />

      {offices.map((office, index) => (
        <OfficeRecord key={office.id} office={office} tone={index % 2 === 0 ? 'paper' : 'cream'} />
      ))}

      <div className="bg-cream">
        <div className="wrap flex flex-wrap items-center justify-between gap-4 py-8">
          <p className="text-sm text-muted">{t('about:office.backToContact')}</p>
          <Link
            to="/contact"
            className="u-step inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-card)] bg-ink px-6 py-3 text-sm font-medium text-paper hover:bg-gold-deep"
          >
            {t('about:office.contactLink')}
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </>
  )
}
