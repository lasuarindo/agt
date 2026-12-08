/**
 * Shape of the `data` object returned by the service detail locale namespaces
 * (`hologram`, `tafeta`). Kept structural so both pages share one contract.
 */
export interface ServiceData {
  id: string
  title: string
  subtitle: string
  hero: {
    badge: string
    title: string
    subtitle: string
    description: string
    stats: { value: string; label: string }[]
  }
  overview: {
    title: string
    description: string[]
    highlights: string[]
  }
  features: { icon: string; title: string; description: string; details: string[] }[]
  specifications: {
    title: string
    items: { label: string; value: string }[]
  }
  implementation: {
    title: string
    description: string
    steps: { num: string; title: string; description: string; duration: string; icon: string }[]
  }
  useCases: {
    title: string
    description: string
    industries: { icon: string; name: string; description: string; examples: string[] }[]
  }
  benefits: {
    title: string
    items: { icon: string; title: string; description: string }[]
  }
  gallery: {
    title: string
    description: string
    items: { title: string; description: string }[]
  }
  pricing: {
    title: string
    description: string
    note: string
    packages: {
      name: string
      description: string
      price: string
      priceNote: string
      popular: boolean
      features: { text: string; included: boolean }[]
      cta: string
      highlight: string
    }[]
    addons: { title: string; description: string; price: string; icon: string }[]
  }
  customSolution: {
    title: string
    description: string
    features: { icon: string; title: string; desc: string }[]
    process: string[]
  }
  faq: {
    title: string
    items: { q: string; a: string }[]
  }
}
