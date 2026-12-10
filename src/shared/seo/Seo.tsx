import { useEffect } from 'react'
import { useLocation } from 'react-router'

export const SITE_URL = 'https://authenticguards.com'

function setLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.rel = rel
    document.head.appendChild(el)
  }
  el.href = href
}

function setMeta(property: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[property="${property}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute('property', property)
    document.head.appendChild(el)
  }
  el.content = content
}

/**
 * Keeps the route-dependent SEO tags in sync with the SPA location:
 * a self-referencing canonical and `og:url`.
 */
export function Seo() {
  const { pathname } = useLocation()

  useEffect(() => {
    const path = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
    const url = `${SITE_URL}${path}`

    setLink('canonical', url)
    setMeta('og:url', url)
  }, [pathname])

  return null
}
