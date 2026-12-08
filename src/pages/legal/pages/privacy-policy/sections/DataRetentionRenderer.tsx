import { useTranslation } from 'react-i18next'
import { getPrivacyData } from '@/pages/legal/pages/privacy-policy/data'
import PolicySection from '@/pages/legal/pages/privacy-policy/components/PolicySection'

export default function DataRetentionRenderer() {
  const { t } = useTranslation('privacy')
  const data = getPrivacyData(t).retensiData
  const th = data.tableHeaders
  return (
    <PolicySection id="retensi-data" title={data.title} icon={data.icon}>
      <div className="text-muted leading-relaxed space-y-4">
        <p>{data.intro}</p>
      </div>

      <div className="overflow-x-auto my-6">
        <table className="w-full border border-line overflow-hidden">
          <thead className="bg-cream">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-ink uppercase tracking-wider">{th.type}</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-ink uppercase tracking-wider">{th.period}</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-ink uppercase tracking-wider">{th.basis}</th>
            </tr>
          </thead>
          <tbody className="bg-paper divide-y divide-line">
            {data.table.map((row: { type: string; period: string; basis: string }, idx: number) => (
              <tr key={idx} className="hover:bg-cream transition-colors">
                <td className="px-4 py-3 text-sm font-semibold text-ink">{row.type}</td>
                <td className="px-4 py-3 text-sm text-muted">{row.period}</td>
                <td className="px-4 py-3 text-sm text-muted">{row.basis}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="text-muted leading-relaxed space-y-4">
        <p>{data.closing}</p>
      </div>
    </PolicySection>
  )
}