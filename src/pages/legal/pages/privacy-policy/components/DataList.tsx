import iconMap from '@/pages/legal/pages/privacy-policy/components/IconMap'

/** Flat hairline list of labelled records; icon box, title, description. */
export default function DataList({ items }: { items: { icon: string; title: string; desc: string }[] }) {
  return (
    <ul className="my-4 grid gap-px border border-line bg-line md:grid-cols-2">
      {items.map((item) => (
        <li key={item.title} className="flex items-start gap-3 bg-paper p-4">
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-line bg-cream text-gold-deep">
            {iconMap[item.icon]}
          </span>
          <div className="min-w-0">
            <h4 className="text-sm font-medium">{item.title}</h4>
            <p className="mt-1 text-xs leading-relaxed text-muted">{item.desc}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
