import { Link } from 'react-router'
import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { ArrowRight, Clock } from 'lucide-react'
import { getPrivacyData } from '@/pages/legal/pages/privacy-policy/data'
import PendahuluanRenderer from '@/pages/legal/pages/privacy-policy/sections/PendahuluanRenderer'
import InformasiDikumpulkanRenderer from '@/pages/legal/pages/privacy-policy/sections/InformasiDikumpulkanRenderer'
import PenggunaanInformasiRenderer from '@/pages/legal/pages/privacy-policy/sections/PenggunaanInformasiRenderer'
import BerbagiInformasiRenderer from '@/pages/legal/pages/privacy-policy/sections/BerbagiInformasiRenderer'
import KeamananDataRenderer from '@/pages/legal/pages/privacy-policy/sections/KeamananDataRenderer'
import RetensiDataRenderer from '@/pages/legal/pages/privacy-policy/sections/RetensiDataRenderer'
import HakAndaRenderer from '@/pages/legal/pages/privacy-policy/sections/HakAndaRenderer'
import CookiesRenderer from '@/pages/legal/pages/privacy-policy/sections/CookiesRenderer'
import AnakDiBawahUmurRenderer from '@/pages/legal/pages/privacy-policy/sections/AnakDiBawahUmurRenderer'
import PerubahanKebijakanRenderer from '@/pages/legal/pages/privacy-policy/sections/PerubahanKebijakanRenderer'
import KontakKamiRenderer from '@/pages/legal/pages/privacy-policy/sections/KontakKamiRenderer'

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
      <PendahuluanRenderer />
      <InformasiDikumpulkanRenderer />
      <PenggunaanInformasiRenderer />
      <BerbagiInformasiRenderer />
      <KeamananDataRenderer />
      <RetensiDataRenderer />
      <HakAndaRenderer />
      <CookiesRenderer />
      <AnakDiBawahUmurRenderer />
      <PerubahanKebijakanRenderer />
      <KontakKamiRenderer />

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