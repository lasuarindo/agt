import type { ReactNode } from 'react'

/**
 * Reusable section eyebrow badge (icon + uppercase label) shared by the
 * Technology page sections. `tone` selects the exact container/label classes;
 * `className` is appended to the container for per-section spacing.
 */
type SectionEyebrowTone = 'hero' | 'light' | 'cream' | 'dark'

const TONE_CLASSNAMES: Record<SectionEyebrowTone, { container: string; label: string }> = {
  hero: {
    container:
      'inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-[#C5A059]/40 px-4 py-2 rounded-full mb-6',
    label: 'text-xs font-bold text-[#8C6F3D] uppercase tracking-widest'
  },
  light: {
    container:
      'inline-flex items-center gap-2 bg-white border border-[#E8D09E]/40 px-4 py-2 rounded-full',
    label: 'text-xs font-bold text-[#8C6F3D] uppercase tracking-widest'
  },
  cream: {
    container:
      'inline-flex items-center gap-2 bg-[#FAF8F5] border border-[#E8D09E]/40 px-4 py-2 rounded-full',
    label: 'text-xs font-bold text-[#8C6F3D] uppercase tracking-widest'
  },
  dark: {
    container:
      'inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/10 px-4 py-2 rounded-full',
    label: 'text-xs font-bold text-[#E8D09E] uppercase tracking-widest'
  }
}

interface SectionEyebrowProps {
  icon: ReactNode
  label: string
  tone?: SectionEyebrowTone
  className?: string
}

export default function SectionEyebrow({ icon, label, tone = 'light', className }: SectionEyebrowProps) {
  const toneClass = TONE_CLASSNAMES[tone]
  const containerClassName = className ? `${toneClass.container} ${className}` : toneClass.container

  return (
    <div className={containerClassName}>
      {icon}
      <span className={toneClass.label}>{label}</span>
    </div>
  )
}