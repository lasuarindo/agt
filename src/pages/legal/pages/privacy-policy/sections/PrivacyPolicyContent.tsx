import { Link } from 'react-router'
import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { ArrowRight, Clock } from 'lucide-react'
import { getPrivacyData } from '@/pages/legal/pages/privacy-policy/data'
import IntroductionRenderer from '@/pages/legal/pages/privacy-policy/sections/IntroductionRenderer'
import InformationCollectedRenderer from '@/pages/legal/pages/privacy-policy/sections/InformationCollectedRenderer'
import InformationUsageRenderer from '@/pages/legal/pages/privacy-policy/sections/InformationUsageRenderer'
import InformationSharingRenderer from '@/pages/legal/pages/privacy-policy/sections/InformationSharingRenderer'
import DataSecurityRenderer from '@/pages/legal/pages/privacy-policy/sections/DataSecurityRenderer'
import DataRetentionRenderer from '@/pages/legal/pages/privacy-policy/sections/DataRetentionRenderer'
import YourRightsRenderer from '@/pages/legal/pages/privacy-policy/sections/YourRightsRenderer'
import CookiesRenderer from '@/pages/legal/pages/privacy-policy/sections/CookiesRenderer'
import MinorsRenderer from '@/pages/legal/pages/privacy-policy/sections/MinorsRenderer'
import PolicyChangesRenderer from '@/pages/legal/pages/privacy-policy/sections/PolicyChangesRenderer'
import ContactUsRenderer from '@/pages/legal/pages/privacy-policy/sections/ContactUsRenderer'

// ============================================================================
// MAIN CONTENT
// ============================================================================
export default function PrivacyPolicyContent() {
  const { t } = useTranslation('privacy')
  const { meta } = getPrivacyData(t)
  const ui = t('ui', { returnObjects: true }) as Record<string, string>

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="lg:col-span-9 space-y-16"
    >
      <IntroductionRenderer />
      <InformationCollectedRenderer />
      <InformationUsageRenderer />
      <InformationSharingRenderer />
      <DataSecurityRenderer />
      <DataRetentionRenderer />
      <YourRightsRenderer />
      <CookiesRenderer />
      <MinorsRenderer />
      <PolicyChangesRenderer />
      <ContactUsRenderer />

      {/* LAST UPDATED */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-[#FAF8F5] border border-[#E8D09E]/30 rounded-2xl p-6 text-center"
      >
        <div className="flex items-center justify-center gap-2 mb-3">
          <Clock className="w-5 h-5 text-[#8C6F3D]" />
          <p className="text-sm font-bold text-[#1A1A1A]">{ui.lastDocTitle}</p>
        </div>
        <p className="text-lg font-extrabold text-[#1A1A1A] mb-1">{meta.lastUpdated}</p>
        <p className="text-xs text-gray-500">{t('ui.versionSuffix', { version: meta.version, company: meta.company })}</p>
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center"
      >
        <p className="text-gray-500 mb-4">{ui.ctaText}</p>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#8C6F3D] transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
        >
          <span>{ui.ctaButton}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </motion.div>
    </motion.div>
  )
}