/**
 * Renders the small `<Link to="...">` markup used inside the locale strings as
 * an anchor. Content is local i18n data, never user input.
 */
export default function RichText({ content }: { content: string }) {
  const processContent = (text: string) =>
    text.replace(
      /<Link to="([^"]+)">([^<]+)<\/Link>/g,
      '<a href="$1" class="font-medium text-gold-deep underline-offset-4 hover:underline">$2</a>',
    )

  return <span dangerouslySetInnerHTML={{ __html: processContent(content) }} />
}
