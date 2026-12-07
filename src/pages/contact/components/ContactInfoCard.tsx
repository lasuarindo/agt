import type { ReactNode } from 'react'
import { ExternalLink } from 'lucide-react'

type ContactInfoCardProps = {
  href: string
  icon: ReactNode
  title: string
  desc: string
  value: string
  valueClassName?: string
  cta: string
}

const DEFAULT_VALUE_CLASS = 'text-base font-bold text-[#1A1A1A] mb-3'

export default function ContactInfoCard({
  href,
  icon,
  title,
  desc,
  value,
  valueClassName = DEFAULT_VALUE_CLASS,
  cta
}: ContactInfoCardProps) {
  return (
    <a
      href={href}
      className="group bg-white rounded-3xl p-6 border border-[#E8D09E]/30 shadow-sm hover:shadow-xl hover:border-[#C5A059]/40 transition-all duration-300 hover:-translate-y-0.5"
    >
      <div className="flex flex-col h-full">
        <div className="w-12 h-12 bg-[#E8D09E]/20 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#E8D09E]/30 transition-colors">
          {icon}
        </div>
        <div className="flex-1 mb-4">
          <h4 className="text-lg font-bold text-[#1A1A1A] mb-2">{title}</h4>
          <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
        </div>
        <p className={valueClassName}>{value}</p>
        <div className="flex items-center gap-2 text-sm font-medium text-[#8C6F3D] group-hover:text-[#6b5530]">
          <span>{cta}</span>
          <ExternalLink className="w-4 h-4" />
        </div>
      </div>
    </a>
  )
}