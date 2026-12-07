import { useTranslation } from 'react-i18next'
import { getPrivacyData } from '@/pages/legal/pages/privacy-policy/data'
import PolicySection from '@/pages/legal/pages/privacy-policy/components/PolicySection'

export default function DataRetentionRenderer() {
  const { t } = useTranslation('privacy')
  const data = getPrivacyData(t).retensiData
  const th = data.tableHeaders
  return (
    <PolicySection id="retensi-data" title={data.title} icon={data.icon}>
      <div className="text-gray-600 leading-relaxed space-y-4">
        <p>{data.intro}</p>
      </div>

      <div className="overflow-x-auto my-6">
        <table className="w-full border border-gray-200 rounded-xl overflow-hidden">
          <thead className="bg-[#FAF8F5]">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">{th.type}</th>
              <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">{th.period}</th>
              <th className="px-4 py-3 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">{th.basis}</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {data.table.map((row: any, idx: number) => (
              <tr key={idx} className="hover:bg-[#FAF8F5] transition-colors">
                <td className="px-4 py-3 text-sm font-semibold text-[#1A1A1A]">{row.type}</td>
                <td className="px-4 py-3 text-sm text-gray-600">{row.period}</td>
                <td className="px-4 py-3 text-sm text-gray-600">{row.basis}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="text-gray-600 leading-relaxed space-y-4">
        <p>{data.closing}</p>
      </div>
    </PolicySection>
  )
}