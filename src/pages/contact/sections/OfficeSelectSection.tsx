import type { ReactNode } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import type { OfficeProps } from '@/entities/offices'
import { Section } from '@/shared/ui/Section'

/**
 * Office ledger: every office is a visible row, one is active. Plain buttons
 * (`aria-pressed`) instead of a custom dropdown, so the choice is readable and
 * keyboard-friendly. The selected office's contact cards render below it.
 */
export default function OfficeSelectSection({
  activeOffice,
  setActiveOffice,
  offices,
  children,
}: {
  activeOffice: OfficeProps
  setActiveOffice: (office: OfficeProps) => void
  offices: OfficeProps[]
  children?: ReactNode
}) {
  const { t } = useTranslation('contact')

  return (
    <Section
      id="office"
      eyebrow={t('officeSelect.eyebrow')}
      title={`${t('officeSelect.titlePre')} ${t('officeSelect.titleHighlight')}`}
      lead={t('officeSelect.subtitle')}
      tone="paper"
    >
      <ul className="border-t border-line">
        {offices.map((office, position) => {
          const isActive = office.id === activeOffice.id

          return (
            <li key={office.id} className="border-b border-line">
              <button
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveOffice(office)}
                className={`group grid w-full grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 px-4 py-5 text-left transition-colors duration-200 md:grid-cols-[4rem_1fr_auto] md:px-6 ${
                  isActive ? 'bg-cream' : 'hover:bg-cream/60'
                }`}
              >
                <span className="text-xs font-medium tabular-nums tracking-[0.18em] text-gold-deep">
                  0{position + 1}
                </span>

                <span className="min-w-0">
                  <span className="block text-xl tracking-tight md:text-2xl">{office.city}</span>
                  <span className="mt-1 block truncate text-xs uppercase tracking-[0.14em] text-muted">
                    {office.countryName} / {office.address.split('\n')[0]}
                  </span>
                </span>

                <span className="inline-flex items-center gap-2 text-[0.625rem] font-medium uppercase tracking-[0.16em] text-muted">
                  {t(`officeSelect.type.${office.type}`)}
                  <span
                    aria-hidden="true"
                    className={`inline-flex h-5 w-5 items-center justify-center border ${
                      isActive ? 'border-gold text-gold-deep' : 'border-line text-transparent'
                    }`}
                  >
                    <Check className="h-3 w-3" />
                  </span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>

      {children}

      <Link
        to="/about/offices"
        className="u-underline mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-gold-deep"
      >
        {t('officeSelect.detailsLink')}
        <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
      </Link>
    </Section>
  )
}
