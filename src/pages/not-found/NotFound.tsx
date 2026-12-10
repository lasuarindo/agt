import { ArrowLeft } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/shared/ui/Button'
import { useNoindex } from '@/shared/seo/use-noindex'

/**
 * 404 page. One idea: the page is not here. Editorial type on a cream ground,
 * one action back home; no decoration beyond the serial label motif.
 */
export default function NotFound() {
  const { t } = useTranslation('notfound')
  useNoindex()

  return (
    <section id="not-found" aria-labelledby="not-found-h" className="m-enter bg-cream text-ink">
      <div className="wrap py-24 md:py-32">
        <p className="text-[clamp(4rem,12vw,8rem)] font-normal leading-none tracking-[-0.04em] tabular-nums text-gold-deep">
          404
        </p>

        <h1
          id="not-found-h"
          className="mt-6 max-w-[20ch] text-3xl font-normal leading-tight tracking-[-0.03em] md:text-5xl"
        >
          {t('title')}
        </h1>

        <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-muted md:text-lg">
          {t('description')}
        </p>

        <div className="mt-8">
          <Button to="/" icon={<ArrowLeft aria-hidden="true" className="h-5 w-5" />}>
            {t('backHome')}
          </Button>
        </div>
      </div>
    </section>
  )
}
