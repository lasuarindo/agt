import { useTranslation } from 'react-i18next'
import type { TFunction } from 'i18next'
import { AlertCircle, ArrowRight, Calendar, Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react'
import type { OfficeProps } from '@/entities/offices'
import { Section } from '@/shared/ui/Section'

const DAY_KEYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'] as const

const getCurrentDay = (t: TFunction) => t(`days.${DAY_KEYS[new Date().getDay()]}`)

/**
 * Selected office detail: address and map action, operating hours, holidays and
 * the business-visit action. One idea: visit this office.
 */
export default function OfficeSelectedDetailSection({ activeOffice }: { activeOffice: OfficeProps }) {
  const { t } = useTranslation('contact')
  const currentDay = getCurrentDay(t)

  return (
    <Section
      id="office-detail"
      eyebrow={t('detail.eyebrow')}
      title={
        <>
          {t('detail.titlePre')}{' '}
          <span className="text-gold-deep">{t('detail.titleHighlight', { city: activeOffice.city })}</span>
        </>
      }
      lead={t('detail.subtitle', { city: activeOffice.city })}
      tone="cream"
    >
      <div key={activeOffice.id} className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        {/* Address and map */}
        <div className="flex flex-col border border-line bg-paper p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4 text-xs font-medium uppercase tracking-[0.16em]">
            <span className="text-gold-deep">{activeOffice.label}</span>
            <span className="text-muted">{t(`officeSelect.type.${activeOffice.type}`)}</span>
          </div>

          <p className="mt-6 text-2xl tracking-tight md:text-3xl">{activeOffice.city}</p>
          <address className="mt-3 whitespace-pre-line text-sm not-italic leading-relaxed text-muted">
            {activeOffice.address}
          </address>

          <dl className="mt-6 space-y-1 text-sm">
            <div className="flex items-center gap-2">
              <dt className="sr-only">{t('contactCards.phoneTitle')}</dt>
              <Phone aria-hidden="true" className="h-4 w-4 shrink-0 text-gold" />
              <dd>
                <a href={activeOffice.phoneLink} className="inline-flex min-h-11 items-center hover:text-gold-deep">
                  {activeOffice.phoneDisplay}
                </a>
              </dd>
            </div>
            <div className="flex items-center gap-2">
              <dt className="sr-only">{t('contactCards.emailTitle')}</dt>
              <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-gold" />
              <dd className="min-w-0">
                <a href={`mailto:${activeOffice.email}`} className="inline-flex min-h-11 items-center break-all hover:text-gold-deep">
                  {activeOffice.email}
                </a>
              </dd>
            </div>
          </dl>

          <a
            href={activeOffice.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="u-step mt-auto inline-flex min-h-11 items-center justify-center gap-2 border border-line bg-cream px-4 py-2 text-sm font-medium text-ink hover:border-gold hover:bg-paper"
          >
            <MapPin aria-hidden="true" className="h-4 w-4 text-gold-deep" />
            {t('detail.mapCta')}
            <ExternalLink aria-hidden="true" className="h-3.5 w-3.5 text-muted" />
          </a>
        </div>

        {/* Hours and holidays */}
        <div className="flex flex-col gap-6">
          <div className="border border-line bg-paper p-6">
            <div className="flex items-start gap-3 border-b border-line pb-4">
              <Clock aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" />
              <div>
                <h3 className="text-lg tracking-tight">{t('detail.hoursTitle')}</h3>
                {activeOffice.timezone && (
                  <p className="mt-0.5 text-xs uppercase tracking-[0.14em] text-muted">{activeOffice.timezone}</p>
                )}
              </div>
            </div>

            <ul className="divide-y divide-line text-sm">
              {activeOffice.operatingHours.map((item, index) => {
                const isToday = item.day.toLowerCase().includes(currentDay.toLowerCase())
                return (
                  <li
                    key={`${activeOffice.id}-hour-${index}`}
                    className={`flex items-baseline justify-between gap-3 py-2.5 ${isToday ? 'text-ink' : 'text-muted'}`}
                  >
                    <span className="flex items-center gap-2">
                      {item.day}
                      {isToday && (
                        <span className="inline-flex h-5 items-center border border-gold px-1.5 text-[0.625rem] font-medium uppercase tracking-[0.12em] text-gold-deep">
                          {t('detail.today')}
                        </span>
                      )}
                    </span>
                    <span className={`shrink-0 whitespace-nowrap tabular-nums ${item.isClosed ? 'text-muted' : 'text-ink'}`}>
                      {item.hours}
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="border border-line bg-paper p-6">
            <div className="flex items-start gap-3 border-b border-line pb-4">
              <Calendar aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" />
              <h3 className="text-lg tracking-tight">{t('detail.holidaysTitle')}</h3>
            </div>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              {activeOffice.holidays.map((holiday, index) => (
                <li key={`${activeOffice.id}-holiday-${index}`} className="flex items-start gap-2">
                  <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 bg-gold" />
                  {holiday}
                </li>
              ))}
            </ul>
            {activeOffice.notes && (
              <p className="mt-4 flex items-start gap-2 border-t border-line pt-4 text-xs leading-relaxed text-muted">
                <AlertCircle aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-deep" />
                {activeOffice.notes}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Business visit */}
      <div className="mt-8 flex flex-col gap-6 border border-line bg-ink-soft p-6 text-paper md:flex-row md:items-center md:justify-between md:p-8">
        <div className="max-w-[60ch]">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-sand">{t('detail.visitTitle')}</p>
          <p className="mt-2 text-sm leading-relaxed text-paper/70">
            {t('detail.visitDesc', { city: activeOffice.city })}
          </p>
        </div>
        <a
          href={`mailto:${activeOffice.email}?subject=${encodeURIComponent(t('detail.visitTitle'))}%20${activeOffice.city}`}
          className="u-step inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-[var(--radius-card)] border border-paper/30 px-6 py-3 text-sm font-medium text-paper hover:border-gold hover:bg-paper/5"
        >
          {t('detail.visitCta')}
          <ArrowRight aria-hidden="true" className="h-4 w-4 text-gold" />
        </a>
      </div>
    </Section>
  )
}
