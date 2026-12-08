import { useTranslation } from 'react-i18next'
import { Mail, Phone } from 'lucide-react'
import type { OfficeProps } from '@/entities/offices'
import ContactInfoCard from '@/pages/contact/components/ContactInfoCard'

/**
 * Contact channels for the selected office, rendered as a two-column ledger
 * under the office list (no section of its own).
 */
export default function OfficeSelectedContactSection({ activeOffice }: { activeOffice: OfficeProps }) {
  const { t } = useTranslation('contact')

  return (
    <div key={activeOffice.id} className="mt-8 grid gap-4 lg:grid-cols-2">
      <ContactInfoCard
        href={activeOffice.phoneLink}
        icon={<Phone className="h-5 w-5" />}
        title={t('contactCards.phoneTitle')}
        desc={t('contactCards.phoneDesc')}
        value={activeOffice.phoneDisplay}
        cta={t('contactCards.phoneCta')}
      />

      <ContactInfoCard
        href={`mailto:${activeOffice.email}`}
        icon={<Mail className="h-5 w-5" />}
        title={t('contactCards.emailTitle')}
        desc={t('contactCards.emailDesc')}
        value={activeOffice.email}
        cta={t('contactCards.emailCta')}
      />
    </div>
  )
}
