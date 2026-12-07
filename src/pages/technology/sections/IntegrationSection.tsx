import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { Printer, Boxes, FileCheck, BarChart3, Users, Activity, Code2 } from 'lucide-react'
import SectionEyebrow from '@/pages/technology/components/SectionEyebrow'

// ============================================================================
// INTEGRATION CAPABILITIES SECTION
// ============================================================================
export default function IntegrationSection() {
  const { t } = useTranslation('technology')
  const integrationIcons = [
    <Printer className="w-5 h-5" />,
    <Boxes className="w-5 h-5" />,
    <FileCheck className="w-5 h-5" />,
    <BarChart3 className="w-5 h-5" />,
    <Users className="w-5 h-5" />,
    <Activity className="w-5 h-5" />
  ]
  const integrations = (t('integration.integrations', { returnObjects: true }) as { title: string; desc: string }[])
    .map((it, idx) => ({ ...it, icon: integrationIcons[idx] }))

  /* [COMING SOON - BELUM ADA DI PROPOSAL 2020]
     Fitur integrasi di bawah ini belum disebutkan di proposal Authentic Guards 2020,
     namun merupakan standar industri modern yang bisa ditambahkan untuk rancangan kedepan.
     Aktifkan ketika fitur-fitur berikut sudah dikembangkan:
     - RESTful API dengan dokumentasi lengkap & SDK
     - Mobile SDK native (iOS & Android)
     - Web Widget embeddable
     - ERP Integration (SAP, Oracle)
     - Webhook Support untuk real-time notifications
  */
  // const upcomingIntegrations = [...]

  return (
    <section className="py-16 md:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <SectionEyebrow tone="cream" className="mb-4" icon={<Code2 className="w-4 h-4 text-[#8C6F3D]" />} label={t('integration.eyebrow')} />
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#1A1A1A] leading-tight tracking-tight mb-4">
                {t('integration.titlePre')} <span className="text-transparent bg-clip-text bg-linear-to-r from-[#8C6F3D] to-[#C5A059]">{t('integration.titleHighlight')}</span>
              </h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                {t('integration.desc')}
              </p>
            </div>

            <div className="bg-linear-to-br from-[#1A1A1A] to-[#2a2a2a] rounded-3xl p-6 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#C5A059]/10 rounded-full blur-3xl" />

              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 bg-[#C5A059] rounded-full animate-pulse" />
                  <span className="text-xs font-bold text-[#C5A059] uppercase tracking-wider">{t('integration.flow')}</span>
                </div>

                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 font-mono text-sm">
                  <p className="text-gray-400 mb-2">// AG Backend → Client Print</p>
                  <p className="text-[#C5A059]">AG Codes <span className="text-gray-500">→</span> <span className="text-[#E8D09E]">Batch & Pack</span></p>
                  <p className="text-[#C5A059]">Print Driver <span className="text-gray-500">→</span> <span className="text-[#E8D09E]">QR Label</span></p>
                  <p className="text-gray-500 text-xs mt-3">Quality Control: Active</p>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-4">
                  <div className="bg-white/5 rounded-xl p-3">
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider">Capacity</p>
                    <p className="text-sm font-bold text-white">100M / Day</p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-3">
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider">Standard</p>
                    <p className="text-sm font-bold text-white">ISO 27000</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {integrations.map((integration, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="group flex gap-3 p-4 bg-[#FAF8F5] rounded-2xl border border-gray-100 hover:border-[#E8D09E]/40 hover:shadow-md transition-all"
              >
                <div className="w-10 h-10 bg-[#E8D09E]/30 text-[#8C6F3D] rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  {integration.icon}
                </div>
                <div>
                  <h4 className="font-bold text-[#1A1A1A] text-sm mb-1">{integration.title}</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">{integration.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
