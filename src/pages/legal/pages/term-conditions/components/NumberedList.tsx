/** Ordered list for clauses that are genuinely a numbered sequence. */
export default function NumberedList({ items }: { items: string[] }) {
  return (
    <ol className="my-4 list-decimal space-y-2 pl-5 text-muted marker:tabular-nums marker:text-gold-deep">
      {items.map((item, idx) => (
        <li key={idx} className="pl-1 leading-relaxed">{item}</li>
      ))}
    </ol>
  )
}
