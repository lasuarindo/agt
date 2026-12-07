import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { Globe } from 'lucide-react'
import { getSocialIcon, getSocialColor, type OfficeProps, type SocialMedia } from '@/entities/offices'

// ============================================================================
// SOCIAL MEDIA SECTION - Dinamis per offices
// ============================================================================
export default function OfficeSelectedSocialSection({ activeOffice }: { activeOffice: OfficeProps }) {
  const { t } = useTranslation('contact')
  if (!activeOffice.socialMedia || activeOffice.socialMedia.length === 0) {
    return null
  }

  return (
    <section className="py-16 md:py-24 bg-[#FAF8F5] relative">
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl p-6 md:p-10 border border-[#E8D09E]/30 shadow-sm"
        >
          <div className="flex items-start gap-3 mb-6">
            <div className="p-2.5 bg-[#E8D09E]/20 text-[#8C6F3D] rounded-xl">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#1A1A1A] mb-1">
                {t('social.title', { city: activeOffice.city })}
              </h3>
              <p className="text-sm text-gray-500">
                {t('social.subtitle', { city: activeOffice.city })}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {activeOffice.socialMedia.map((social: SocialMedia, idx: number) => {
              const Icon = getSocialIcon(social.platform)
              const colorClass = getSocialColor(social.platform)
              return (
                <a
                  key={idx}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex items-center gap-2.5 px-4 py-3 rounded-xl border transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${colorClass}`}
                  title={social.label || social.username}
                >
                  <div className="p-1.5 bg-white rounded-lg shadow-sm">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-semibold truncate max-w-[140px]">
                    {social.username}
                  </span>
                </a>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}