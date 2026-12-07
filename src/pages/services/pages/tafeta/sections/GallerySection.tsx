import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { Tags, Smartphone, ChartColumn, Shirt } from 'lucide-react'
import type { ServiceData } from '@/pages/services/pages/tafeta/types'

// ============================================================================
// GALLERY SECTION
// ============================================================================
export default function GallerySection({ data }: { data: ServiceData }) {
  const { t } = useTranslation('tafeta')
  const { gallery, color } = data
  const placeholders = [
    <Tags className="w-12 h-12 opacity-60" />,
    <Shirt className="w-12 h-12 opacity-60" />,
    <Smartphone className="w-12 h-12 opacity-60" />,
    <ChartColumn className="w-12 h-12 opacity-60" />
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
          <p className={`text-xs font-bold ${color.text} uppercase tracking-widest`}>{t('ui.galleryEyebrow')}</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#1A1A1A] tracking-tight">
            {gallery.title}
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            {gallery.description}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {gallery.items.map((item: any, idx: number) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group relative aspect-square bg-linear-to-br from-[#FAF8F5] to-white rounded-2xl border-2 border-dashed border-[#E8D09E]/40 hover:border-[#C5A059]/60 flex flex-col items-center justify-center p-6 transition-all duration-300 hover:shadow-md"
            >
              <div className="text-6xl mb-3 opacity-60">{placeholders[idx % placeholders.length]}</div>
              <h4 className="font-bold text-[#1A1A1A] text-center mb-1">{item.title}</h4>
              <p className="text-xs text-gray-500 text-center">{item.description}</p>
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-[10px] font-bold text-[#8C6F3D] bg-[#E8D09E]/20 px-2 py-0.5 rounded">
                  {t('ui.comingSoon')}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <p className="text-sm text-gray-500 italic">
            {t('ui.galleryNote')}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
