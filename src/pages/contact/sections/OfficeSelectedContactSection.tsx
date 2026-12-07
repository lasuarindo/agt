import { motion, AnimatePresence } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { Phone, Mail } from 'lucide-react'
import type { OfficeProps } from '@/entities/offices'
import ContactInfoCard from '@/pages/contact/components/ContactInfoCard'

// ============================================================================
// OFFICE CONTACT CARDS - Dinamis berdasarkan offices terpilih
// ============================================================================
export default function OfficeSelectedContactSection({ activeOffice }: { activeOffice: OfficeProps }) {
  const { t } = useTranslation('contact')
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={activeOffice.id + '-contact'}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4 }}
        className="max-w-7xl mx-auto px-4 md:px-8 -mt-6 relative z-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Phone Card */}
          <ContactInfoCard
            href={activeOffice.phoneLink}
            icon={<Phone className="w-6 h-6 text-[#8C6F3D]" />}
            title={t('contactCards.phoneTitle')}
            desc={t('contactCards.phoneDesc')}
            value={activeOffice.phoneDisplay}
            cta={t('contactCards.phoneCta')}
          />

          {/* Email Card */}
          <ContactInfoCard
            href={`mailto:${activeOffice.email}`}
            icon={<Mail className="w-6 h-6 text-[#8C6F3D]" />}
            title={t('contactCards.emailTitle')}
            desc={t('contactCards.emailDesc')}
            value={activeOffice.email}
            valueClassName="text-base font-bold text-[#1A1A1A] mb-3 truncate"
            cta={t('contactCards.emailCta')}
          />
        </div>
      </motion.div>
    </AnimatePresence>
  )
}