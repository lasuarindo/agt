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
      <div className="text-gray-600 leading-relaxed space-y-4">
        <p>{data.intro}</p>
      </div>
      <div className="overflow-x-auto my-6">
        <table className="w-full border border-gray-200 rounded-xl overflow-hidden">
          <thead className="bg-[#FAF8F5]">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">{th.aspect}</th>
              <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">{th.terms}</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {data.table.map((row: any, idx: number) => (
              <tr key={idx} className="hover:bg-[#FAF8F5] transition-colors">
                <td className="px-4 py-3 text-sm font-semibold text-[#1A1A1A]">{row.aspect}</td>
                <td className="px-4 py-3 text-sm text-gray-600">{row.terms}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <CalloutBox type={data.callout.type as any} title={data.callout.title}>
        <RichText content={data.callout.content} />
      </CalloutBox>
      <div className="text-gray-600 leading-relaxed space-y-4">
        <p>{data.priceChange}</p>
      </div>
    </TermsSection>
  )
}
