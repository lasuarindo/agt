import { useTranslation } from 'react-i18next'
import CalloutBox from '@/pages/legal/pages/term-conditions/components/CalloutBox'
import RichText from '@/pages/legal/pages/term-conditions/components/RichText'
import TermsSection from '@/pages/legal/pages/term-conditions/components/TermsSection'
import { getTermsData } from '@/pages/legal/pages/term-conditions/data'

// ============================================================================
// PAYMENT & PRICING
// ============================================================================
export default function PaymentPricingRenderer() {
  const { t } = useTranslation('terms')
  const data = getTermsData(t).paymentPricing
  const th = data.tableHeaders
  return (
    <TermsSection id="paymentPricing" title={data.title} icon={data.icon}>
      <div className="text-muted leading-relaxed space-y-4">
        <p>{data.intro}</p>
      </div>
      <div className="overflow-x-auto my-6">
        <table className="w-full border border-line overflow-hidden">
          <thead className="bg-cream">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-ink uppercase tracking-wider">{th.aspect}</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-ink uppercase tracking-wider">{th.terms}</th>
            </tr>
          </thead>
          <tbody className="bg-paper divide-y divide-line">
            {data.table.map((row: { aspect: string; terms: string }, idx: number) => (
              <tr key={idx} className="hover:bg-cream transition-colors">
                <td className="px-4 py-3 text-sm font-semibold text-ink">{row.aspect}</td>
                <td className="px-4 py-3 text-sm text-muted">{row.terms}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <CalloutBox type={data.callout.type} title={data.callout.title}>
        <RichText content={data.callout.content} />
      </CalloutBox>
      <div className="text-muted leading-relaxed space-y-4">
        <p>{data.priceChange}</p>
      </div>
    </TermsSection>
  )
}
