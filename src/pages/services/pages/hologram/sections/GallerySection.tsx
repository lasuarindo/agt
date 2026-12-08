import { useTranslation } from 'react-i18next'
import { ChartColumn, Package, Smartphone, Tags, type LucideIcon } from 'lucide-react'
import { Section } from '@/shared/ui/Section'
import type { ServiceData } from '@/pages/services/pages/hologram/types'

const ICONS: LucideIcon[] = [Tags, Package, Smartphone, ChartColumn]

interface GalleryItem {
  title: string
  description: string
}

/**
 * Gallery placeholders. There are no real client photos yet, so each slot is
 * type-led and labelled coming soon; nothing pretends to be documentation.
 */
export default function GallerySection({ data }: { data: ServiceData }) {
  const { t } = useTranslation('hologram')
  const { gallery } = data

  return (
    <Section
      id="gallery"
      eyebrow={t('ui.galleryEyebrow')}
      title={gallery.title}
      lead={gallery.description}
      tone="paper"
    >
      <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {(gallery.items as GalleryItem[]).map((item, index) => {
          const Icon = ICONS[index % ICONS.length]
          return (
            <li key={item.title} className="flex min-h-44 flex-col justify-between bg-cream p-5">
              <div className="flex items-start justify-between gap-3">
                <Icon aria-hidden="true" className="h-6 w-6 text-gold-deep" />
                <span className="text-[0.625rem] font-medium uppercase tracking-[0.14em] text-muted">
                  {t('ui.comingSoon')}
                </span>
              </div>
              <div>
                <h3 className="text-base tracking-tight">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{item.description}</p>
              </div>
            </li>
          )
        })}
      </ul>

      <p className="mt-4 text-xs leading-relaxed text-muted">{t('ui.galleryNote')}</p>
    </Section>
  )
}
