import { motion } from 'motion/react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { ArrowRight, Clock } from 'lucide-react'
import { getTermsData } from '@/pages/legal/pages/term-conditions/data'
import IntroductionRenderer from '@/pages/legal/pages/term-conditions/sections/IntroductionRenderer'
import DefinitionsRenderer from '@/pages/legal/pages/term-conditions/sections/DefinitionsRenderer'
import ServicesRenderer from '@/pages/legal/pages/term-conditions/sections/ServicesRenderer'
import AccountRegistrationRenderer from '@/pages/legal/pages/term-conditions/sections/AccountRegistrationRenderer'
import UserObligationsRenderer from '@/pages/legal/pages/term-conditions/sections/UserObligationsRenderer'
import IntellectualPropertyRenderer from '@/pages/legal/pages/term-conditions/sections/IntellectualPropertyRenderer'
import PaymentPricingRenderer from '@/pages/legal/pages/term-conditions/sections/PaymentPricingRenderer'
import LiabilityLimitationsRenderer from '@/pages/legal/pages/term-conditions/sections/LiabilityLimitationsRenderer'
import IndemnificationRenderer from '@/pages/legal/pages/term-conditions/sections/IndemnificationRenderer'
import ServiceTerminationRenderer from '@/pages/legal/pages/term-conditions/sections/ServiceTerminationRenderer'
import DisputeResolutionRenderer from '@/pages/legal/pages/term-conditions/sections/DisputeResolutionRenderer'
import GoverningLawRenderer from '@/pages/legal/pages/term-conditions/sections/GoverningLawRenderer'
import ChangesToTermsRenderer from '@/pages/legal/pages/term-conditions/sections/ChangesToTermsRenderer'
import ContactUsRenderer from '@/pages/legal/pages/term-conditions/sections/ContactUsRenderer'

// ============================================================================
// MAIN CONTENT
// ============================================================================
export default function TermsContent() {
  const { t } = useTranslation('terms')
  const { lastUpdated, cta } = getTermsData(t)

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="lg:col-span-9 space-y-16"
    >
      <IntroductionRenderer />
      <DefinitionsRenderer />
      <ServicesRenderer />
      <AccountRegistrationRenderer />
      <UserObligationsRenderer />
      <IntellectualPropertyRenderer />
      <PaymentPricingRenderer />
      <LiabilityLimitationsRenderer />
      <IndemnificationRenderer />
      <ServiceTerminationRenderer />
      <DisputeResolutionRenderer />
      <GoverningLawRenderer />
      <ChangesToTermsRenderer />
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
          <p className="text-sm font-bold text-[#1A1A1A]">{lastUpdated.label}</p>
        </div>
        <p className="text-lg font-extrabold text-[#1A1A1A] mb-1">{lastUpdated.date}</p>
        <p className="text-xs text-gray-500">{lastUpdated.version} • {lastUpdated.company}</p>
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center"
      >
        <p className="text-gray-500 mb-4">{cta.question}</p>
        <Link
          to={cta.link}
          className="inline-flex items-center gap-2 bg-[#1A1A1A] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#8C6F3D] transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
        >
          <span>{cta.buttonText}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </motion.div>
    </motion.div>
  )
}
