import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { BadgeCheck, QrCode, Shield, Lock, Sparkles } from 'lucide-react'
import SectionEyebrow from '@/pages/technology/components/SectionEyebrow'

// ============================================================================
// SECURITY & COMPLIANCE SECTION
// ============================================================================
export default function SecurityComplianceSection() {
  const { t } = useTranslation('technology')
  const certIcons = [
    <BadgeCheck className="w-6 h-6" />,
    <QrCode className="w-6 h-6" />
  ]
  const certStyles = [
    { bg: 'bg-[#E8D09E]/40', text: 'text-[#8C6F3D]' },
    { bg: 'bg-[#C5A059]/20', text: 'text-[#6b5530]' }
  ]
  const certifications = (t('security.certs', { returnObjects: true }) as { title: string; desc: string }[])
    .map((cert, idx) => ({ ...cert, icon: certIcons[idx], ...certStyles[idx] }))

  /* [COMING SOON - BELUM ADA DI PROPOSAL 2020]
     certifications di bawah ini belum disebutkan di proposal Authentic Guards 2020,
     namun merupakan standar industri yang bisa ditambahkan untuk rancangan kedepan.
     Aktifkan ketika certifications berikut sudah diperoleh:
     - GDPR Compliant (untuk ekspansi ke Eropa)
     - SOC 2 Type II (audit independen keamanan data)
     - PCI DSS (jika ada pemrosesan data kartu pembayaran)
  */
  // const upcomingCertifications = [...]

  return (
    <section className="py-16 md:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6 lg:sticky lg:top-32"
          >
            <div>
              <SectionEyebrow tone="cream" className="mb-4" icon={<Shield className="w-4 h-4 text-[#8C6F3D]" />} label={t('security.eyebrow')} />
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#1A1A1A] leading-tight tracking-tight mb-4">
                {t('security.titlePre')} <br />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-[#8C6F3D] to-[#C5A059]">
                  {t('security.titleHighlight')}
                </span>
              </h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                {t('security.desc')}
              </p>
            </div>

            <div className="bg-linear-to-br from-[#1A1A1A] to-[#2a2a2a] rounded-3xl p-6 text-white">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 bg-[#E8D09E]/20 text-[#E8D09E] rounded-xl flex items-center justify-center shrink-0">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold mb-2">{t('security.protectionTitle')}</h4>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {t('security.protectionDesc')}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            {certifications.map((cert, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group flex gap-4 p-5 bg-[#FAF8F5] rounded-2xl border border-gray-100 hover:border-[#E8D09E]/40 hover:shadow-md transition-all"
              >
                <div className={`w-12 h-12 ${cert.bg} ${cert.text} rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                  {cert.icon}
                </div>
                <div>
                  <h3 className="font-bold text-[#1A1A1A] mb-1">{cert.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{cert.desc}</p>
                </div>
              </motion.div>
            ))}

            {/* [COMING SOON] Placeholder untuk certifications mendatang */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="group flex gap-4 p-5 bg-[#FAF8F5]/50 rounded-2xl border border-dashed border-[#E8D09E]/40"
            >
              <div className="w-12 h-12 bg-gray-100 text-gray-400 rounded-xl flex items-center justify-center shrink-0">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-[#1A1A1A] mb-1">{t('security.additionalTitle')}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {t('security.additionalDesc')}
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
