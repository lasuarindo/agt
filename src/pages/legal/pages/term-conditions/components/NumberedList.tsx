// ============================================================================
// NUMBERED LIST
// ============================================================================
export default function NumberedList({ items }: { items: string[] }) {
  return (
    <ol className="list-decimal list-inside space-y-2 ml-4 my-4">
      {items.map((item, idx) => (
        <li key={idx} className="text-gray-600 leading-relaxed">{item}</li>
      ))}
    </ol>
  )
}
