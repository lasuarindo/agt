import { ArrowRight } from 'lucide-react'
import { motion } from 'motion/react'
import { Link } from 'react-router'

/**
 * Shared CTA card for the service detail sections (Hologram, Tafeta).
 * Renders the same `motion.div` + `Link` pair both sections used inline;
 * `delay` is the only per-section difference.
 */
export default function ServiceCtaCard({
  to,
  title,
  desc,
  delay
}: {
  to: string
  title: string
  desc: string
  delay: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
    >
      <Link
        to={to}
        className="group flex gap-4 p-4 bg-[#1A1A1A] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#8C6F3D] transition-all duration-300 shadow-lg hover:shadow-[#8C6F3D]/30 hover:-translate-y-0.5"
      >
        <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </div>
        <div>
          <h4 className="font-bold mb-1">{title}</h4>
          <p className="text-sm leading-relaxed">{desc}</p>
        </div>
      </Link>
    </motion.div>
  )
}