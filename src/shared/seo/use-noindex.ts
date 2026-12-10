import { useEffect } from 'react'

/**
 * Marks the mounted page as `noindex` (used by the 404 route, which the SPA
 * fallback serves with HTTP 200) and removes the tag again on unmount.
 */
export function useNoindex() {
  useEffect(() => {
    let el = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]')
    if (!el) {
      el = document.createElement('meta')
      el.name = 'robots'
      document.head.appendChild(el)
    }
    el.content = 'noindex, follow'

    return () => el?.remove()
  }, [])
}
