import { motion } from 'motion/react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { ArrowRight, BookOpen, ScanLine, Shield, Sparkles, Users } from 'lucide-react'

// ============================================================================
// RELATED RESOURCES SECTION
// ============================================================================
export default function RelatedResourcesSection() {
  const { t } = useTranslation('faq')
  const resourceIcons = [
    <ScanLine className="w-6 h-6" />,
    <Sparkles className="w-6 h-6" />,
    <Users className="w-6 h-6" />,
    <Shield className="w-6 h-6" />
  ]
  const resourceHrefs = ['/technology', '/services/hologram', '/partners/our-client', '/privacy-policy']
  const resourceColors = ['amber', 'purple', 'emerald', 'blue']
  const resources = (t('resources.items', { returnObjects: true }) as { title: string; desc: string }[])
    .map((r, idx) => ({ ...r, icon: resourceIcons[idx], href: resourceHrefs[idx], color: resourceColors[idx] }))

  const colorMap: Record<string, { bg: string; text: string }> = {
    amber: { bg: 'bg-amber-100', text: 'text-amber-600' },
    purple: { bg: 'bg-purple-100', text: 'text-purple-600' },
    emerald: { bg: 'bg-emerald-100', text: 'text-emerald-600' },
    blue: { bg: 'bg-blue-100', text: 'text-blue-600' }
  }

  return (
    <section className="py-16 md:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 space-y-4"
        >
          <div className="inline-flex items-center gap-2 bg-[#FAF8F5] border border-[#E8D09E]/40 px-4 py-2 rounded-full">
            <BookOpen className="w-4 h-4 text-[#8C6F3D]" />
            <span className="text-xs font-bold text-[#8C6F3D] uppercase tracking-widest">{t('resources.eyebrow')}</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1A1A1A] tracking-tight">
            {t('resources.titlePre')} <span className="text-transparent bg-clip-text bg-linear-to-r from-[#8C6F3D] to-[#C5A059]">{t('resources.titleHighlight')}</span>
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed max-w-2xl mx-auto">
            {t('resources.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {resources.map((resource, idx) => {
            const colors = colorMap[resource.color]
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
              >
                <Link
                  to={resource.href}
                  className="group bg-[#FAF8F5] hover:bg-white rounded-2xl p-6 border border-gray-100 hover:border-[#E8D09E]/50 hover:shadow-lg transition-all duration-300 h-full flex flex-col"
                >
                  <div className={`w-12 h-12 ${colors.bg} ${colors.text} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    {resource.icon}
                  </div>
                  <h3 className="text-lg font-bold text-[#1A1A1A] mb-2 group-hover:text-[#8C6F3D] transition-colors">
                    {resource.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4 flex-1">
                    {resource.desc}
                  </p>
                  <div className="flex items-center gap-2 text-sm font-bold text-[#8C6F3D] group-hover:gap-3 transition-all">
                    <span>{t('resources.cta')}</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
