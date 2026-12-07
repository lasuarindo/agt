import { Link } from 'react-router'
import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { ArrowRight, Sparkles, Nfc, Printer, Clock, Compass } from 'lucide-react'

// ============================================================================
// RELATED SERVICES SECTION
// ============================================================================
export default function RelatedServicesSection() {
  const { t } = useTranslation('tafeta')
  const relatedServices = [
    {
      id: 'hologram',
      icon: <Sparkles className="w-6 h-6" />,
      title: 'Hologram dengan QR',
      subtitle: 'Premium Security',
      desc: 'Kombinasi hologram premium dengan kode QR untuk lapisan keamanan ganda.',
      gradient: 'from-[#8C6F3D]/10 to-[#E8D09E]/5',
      iconBg: 'bg-[#E8D09E]/30',
      iconColor: 'text-[#8C6F3D]',
      accentBorder: 'border-[#E8D09E]/40',
      status: 'active'
    },
    {
      id: 'nfc',
      icon: <Nfc className="w-6 h-6" />,
      title: 'Sticker ber-NFC',
      subtitle: 'Smart Technology',
      desc: 'Verifikasi instan via tap & go dengan teknologi NFC. Saat ini masih dalam tahap penelitian.',
      gradient: 'from-gray-100 to-gray-50',
      iconBg: 'bg-gray-200',
      iconColor: 'text-gray-500',
      accentBorder: 'border-dashed border-gray-300',
      status: 'coming-soon'
    },
    {
      id: 'printing',
      icon: <Printer className="w-6 h-6" />,
      title: 'Printing QR pada Kemasan',
      subtitle: 'Direct Integration',
      desc: 'Pencetakan QR langsung pada kemasan dengan integrasi driver printer. Dalam tahap perencanaan.',
      gradient: 'from-gray-100 to-gray-50',
      iconBg: 'bg-gray-200',
      iconColor: 'text-gray-500',
      accentBorder: 'border-dashed border-gray-300',
      status: 'coming-soon'
    }
  ]

  return (
    <section className="py-16 md:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12 space-y-4"
        >
          <p className="text-xs font-bold text-[#8C6F3D] uppercase tracking-widest">{t('ui.relatedEyebrow')}</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1A1A1A] tracking-tight">
            {t('ui.relatedTitlePre')}{' '}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-[#8C6F3D] to-[#C5A059]">
              {t('ui.relatedTitleHighlight')}
            </span>
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            {t('ui.relatedSubtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedServices.map((service, idx) => {
            const isComingSoon = service.status === 'coming-soon'

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`group relative rounded-3xl overflow-hidden transition-all duration-300 p-6 ${
                  isComingSoon
                    ? `bg-white border ${service.accentBorder} opacity-80`
                    : 'bg-white border border-gray-100 hover:border-[#C5A059]/60 shadow-sm hover:shadow-xl'
                }`}
              >
                {isComingSoon && (
                  <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-gray-100 text-gray-500 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                    <Compass className="w-3 h-3" />
                    <span>{t('ui.comingSoon')}</span>
                  </div>
                )}

                {isComingSoon ? (
                  <div className="block">
                    <div className="flex items-start gap-4 mb-4">
                      <div className={`w-12 h-12 ${service.iconBg} ${service.iconColor} rounded-xl flex items-center justify-center shrink-0`}>
                        {service.icon}
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1 block">
                          {service.subtitle}
                        </span>
                        <h3 className="text-lg font-bold text-gray-400">
                          {service.title}
                        </h3>
                      </div>
                    </div>

                    <p className="text-sm text-gray-400 leading-relaxed mb-4 italic">
                      {service.desc}
                    </p>

                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{t('ui.comingSoonNote')}</span>
                    </div>
                  </div>
                ) : (
                  <Link to={`/services/${service.id}`} className="block">
                    <div className="flex items-start gap-4 mb-4">
                      <div className={`w-12 h-12 ${service.iconBg} ${service.iconColor} rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                        {service.icon}
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-[#8C6F3D] uppercase tracking-widest mb-1 block">
                          {service.subtitle}
                        </span>
                        <h3 className="text-lg font-bold text-[#1A1A1A] group-hover:text-[#8C6F3D] transition-colors">
                          {service.title}
                        </h3>
                      </div>
                    </div>

                    <p className="text-sm text-gray-600 leading-relaxed mb-4">{service.desc}</p>

                    <div className="inline-flex items-center gap-2 text-[#8C6F3D] font-bold text-sm group-hover:gap-3 transition-all">
                      <span>{t('ui.learnMore')}</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </Link>
                )}
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <p className="text-sm text-gray-500 italic">
            {t('ui.relatedNotePrefix')}{' '}
            <Link to="/contact" className="text-[#8C6F3D] font-semibold hover:text-[#C5A059] transition-colors">
              {t('ui.relatedNoteContact')}
            </Link>{' '}
            {t('ui.relatedNoteSuffix')}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
