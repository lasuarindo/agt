import { useTranslation } from 'react-i18next'
import { Clock } from 'lucide-react'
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
import { Button } from '@/shared/ui/Button'

/** The terms body: fourteen sections, the document stamp, then one action. */
export default function TermsContent() {
  const { t } = useTranslation('terms')
  const { lastUpdated, cta } = getTermsData(t)

  return (
    <div className="order-1 space-y-14 lg:order-2 lg:col-span-9">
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

      <div className="border border-line bg-cream p-6 text-center">
        <div className="flex items-center justify-center gap-2 text-gold-deep">
          <Clock aria-hidden="true" className="h-4 w-4" />
          <p className="text-xs font-medium uppercase tracking-[0.14em]">{lastUpdated.label}</p>
        </div>
        <p className="mt-3 text-2xl font-normal tabular-nums tracking-tight">{lastUpdated.date}</p>
        <p className="mt-1 text-xs text-muted">
          {lastUpdated.version} • {lastUpdated.company}
        </p>
      </div>

      <div className="flex flex-col items-start gap-4 border-t border-line pt-6">
        <p className="text-sm text-muted">{cta.question}</p>
        <Button to={cta.link}>{cta.buttonText}</Button>
      </div>
    </div>
  )
}
