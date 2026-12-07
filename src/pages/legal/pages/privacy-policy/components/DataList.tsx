import iconMap from '@/pages/legal/pages/privacy-policy/components/IconMap'

// ============================================================================
// DATA LIST
// ============================================================================
export default function DataList({ items }: { items: { icon: string; title: string; desc: string }[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 my-4">
      {items.map((item, idx) => (
        <div key={idx} className="flex items-start gap-3 p-4 bg-[#FAF8F5] rounded-xl border border-gray-100">
          <div className="w-8 h-8 bg-[#E8D09E]/20 text-[#8C6F3D] rounded-lg flex items-center justify-center shrink-0">
            {iconMap[item.icon]}
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-bold text-[#1A1A1A] text-sm mb-1">{item.title}</h4>
            <p className="text-xs text-gray-600 leading-relaxed">{item.desc}</p>
          </div>
        </div>
      ))}
    </div>
  )
}