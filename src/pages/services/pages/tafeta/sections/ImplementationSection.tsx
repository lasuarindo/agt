import React from 'react'
import { motion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { CheckCircle2, Package, FileCheck, Lightbulb, Hash, Handshake, Shirt } from 'lucide-react'
import type { ServiceData } from '@/pages/services/pages/tafeta/types'

// ============================================================================
// IMPLEMENTATION FLOW SECTION
// ============================================================================
export default function ImplementationSection({ data }: { data: ServiceData }) {
  const { t } = useTranslation('tafeta')
  const { implementation, color } = data

  const getIcon = (iconName: string) => {
    const icons: Record<string, React.ReactNode> = {
      Handshake: <Handshake className="w-6 h-6" />,
      Lightbulb: <Lightbulb className="w-6 h-6" />,
      Hash: <Hash className="w-6 h-6" />,
      Shirt: <Shirt className="w-6 h-6" />,
      FileCheck: <FileCheck className="w-6 h-6" />,
      Package: <Package className="w-6 h-6" />
    }
    return icons[iconName] || <CheckCircle2 className="w-6 h-6" />
  }

  return (
    <section className="py-16 md:py-24 bg-linear-to-br from-[#1A1A1A] to-[#2a2a2a] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#8C6F3D]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16 space-y-4"
        >
          <p className="text-[#E8D09E] font-bold tracking-widest uppercase text-xs">{t('ui.implementationEyebrow')}</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            {implementation.title}
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            {implementation.description}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {implementation.steps.map((step: any, idx: number) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-6 hover:bg-white/10 hover:border-[#E8D09E]/30 transition-all"
            >
              <div className="absolute top-4 right-4 text-5xl font-extrabold text-white/5 group-hover:text-[#E8D09E]/10 transition-colors">
                {step.num}
              </div>

              <div className="relative z-10">
                <div className="w-12 h-12 bg-[#E8D09E]/20 text-[#E8D09E] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  {getIcon(step.icon)}
                </div>

                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-bold text-[#E8D09E] bg-[#E8D09E]/20 px-2 py-0.5 rounded">
                    {step.duration}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
