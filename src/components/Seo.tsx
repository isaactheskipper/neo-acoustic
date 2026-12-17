import { useEffect } from 'react'

/* Per-route document head: title, description, Open Graph, canonical and optional
   JSON-LD. Canonical origin is configurable (VITE_CANONICAL_ORIGIN) so the same
   build can serve local previews and the eventual production domain. */

const CANONICAL_ORIGIN = import.meta.env.VITE_CANONICAL_ORIGIN ?? window.location.origin

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export function Seo({
  title,
  description,
  path,
  image,
  jsonLd,
}: {
  title: string
  description: string
  path: string
  image?: string
  jsonLd?: Record<string, unknown>
}) {
  useEffect(() => {
    const url = `${CANONICAL_ORIGIN}${path}`
    document.title = title
    upsertMeta('name', 'description', description)
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:type', 'website')
    upsertMeta('property', 'og:url', url)
    if (image) upsertMeta('property', 'og:image', image)
    upsertMeta('name', 'twitter:card', image ? 'summary_large_image' : 'summary')
    upsertLink('canonical', url)

    const id = 'route-jsonld'
    document.getElementById(id)?.remove()
    if (jsonLd) {
      const script = document.createElement('script')
      script.type = 'application/ld+json'
      script.id = id
      script.textContent = JSON.stringify(jsonLd)
      document.head.appendChild(script)
    }
  }, [title, description, path, image, jsonLd])

  return null
}