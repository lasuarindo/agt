import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { FileText, ChevronRight } from 'lucide-react'
import { getPrivacyData } from '@/pages/legal/pages/privacy-policy/data'
import iconMap from '@/pages/legal/pages/privacy-policy/components/IconMap'

// ============================================================================
// TABLE OF CONTENTS
// ============================================================================
export default function TableOfContents() {
  const { t } = useTranslation('privacy')
  const { tableOfContents } = getPrivacyData(t)
  const ui = t('ui', { returnObjects: true }) as Record<string, string>

  return (
    <motion.aside
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="lg:col-span-3"
    >
      <div className="sticky top-28 bg-white border border-[#E8D09E]/30 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <FileText className="w-5 h-5 text-[#8C6F3D]" />
          <h3 className="font-bold text-[#1A1A1A]">{ui.tocTitle}</h3>
        </div>
        <nav className="space-y-1">
          {tableOfContents.map((section: any) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:text-[#8C6F3D] hover:bg-[#FAF8F5] rounded-lg transition-all group"
            >
              <span className="text-[#8C6F3D]/60 group-hover:text-[#8C6F3D] transition-colors">
                {iconMap[section.icon]}
              </span>
              <span className="flex-1">{section.label}</span>
              <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
          ))}
        </nav>
      </div>
    </motion.aside>
  )
}