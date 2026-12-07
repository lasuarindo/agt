// ============================================================================
// RICH TEXT RENDERER
// ============================================================================
export default function RichText({ content }: { content: string }) {
  const processContent = (text: string) => {
    return text.replace(
      /<Link to="([^"]+)">([^<]+)<\/Link>/g,
      '<a href="$1" class="text-[#8C6F3D] font-semibold hover:underline">$2</a>'
    )
  }

  return (
    <span dangerouslySetInnerHTML={{ __html: processContent(content) }} />
  )
}