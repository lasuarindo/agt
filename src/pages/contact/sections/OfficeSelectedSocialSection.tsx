import { useTranslation } from 'react-i18next'
import { ArrowUpRight } from 'lucide-react'
import { getSocialIcon, type OfficeProps, type SocialMedia } from '@/entities/offices'
import { Section } from '@/shared/ui/Section'

/**
 * Social channels of the selected office. One idea per section: follow this
 * office. Platform icons come from the shared entity helper; no brand colours.
 */
export default function OfficeSelectedSocialSection({ activeOffice }: { activeOffice: OfficeProps }) {
  const { t } = useTranslation('contact')

  if (!activeOffice.socialMedia || activeOffice.socialMedia.length === 0) {
    return null
  }

  return (
    <Section
      id="office-social"
      title={t('social.title', { city: activeOffice.city })}
      lead={t('social.subtitle', { city: activeOffice.city })}
      tone="paper"
    >
      <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {activeOffice.socialMedia.map((social: SocialMedia, index: number) => {
          const Icon = getSocialIcon(social.platform)
          return (
            <li key={`${activeOffice.id}-social-${index}`} className="bg-paper">
              <a
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-14 items-center gap-3 px-4 py-3 transition-colors duration-200 hover:bg-cream"
              >
                <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-gold-deep" />
                <span className="min-w-0 flex-1">
                  <span className="block text-[0.625rem] font-medium uppercase tracking-[0.16em] text-muted">
                    {social.platform}
                  </span>
                  <span className="block truncate text-sm text-ink">{social.label || social.username}</span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
