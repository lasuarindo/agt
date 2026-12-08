import { isRouteErrorResponse, useRouteError } from 'react-router'
import { ArrowLeft, RefreshCw } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Button } from '@/shared/ui/Button'

/**
 * Router error boundary. Keeps the real status and (in dev) the error message,
 * states what happened, and offers one way back plus a retry.
 */
export default function ErrorPage() {
  const error = useRouteError()
  const { t } = useTranslation('error')

  let title = t('title')
  let description = t('description')
  let status = 'ERR'

  if (isRouteErrorResponse(error)) {
    status = String(error.status)
    if (error.status === 404) {
      title = '404'
      description = t('description')
    } else {
      description = error.statusText || description
    }
  } else if (error instanceof Error && import.meta.env.DEV) {
    description = error.message
  }

  return (
    <section id="error" aria-labelledby="error-h" className="m-enter bg-cream text-ink">
      <div className="wrap py-24 md:py-32">
        <p className="text-[clamp(4rem,12vw,8rem)] font-normal leading-none tracking-[-0.04em] tabular-nums text-gold-deep">
          {status}
        </p>

        <h1
          id="error-h"
          className="mt-6 max-w-[20ch] text-3xl font-normal leading-tight tracking-[-0.03em] md:text-5xl"
        >
          {title}
        </h1>

        <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-muted md:text-lg">
          {description}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button to="/" icon={<ArrowLeft aria-hidden="true" className="h-5 w-5" />}>
            {t('backHome')}
          </Button>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="u-step inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-card)] border border-line bg-paper px-6 py-3 text-sm font-medium text-ink hover:border-gold hover:bg-cream md:text-base"
          >
            <RefreshCw aria-hidden="true" className="h-4 w-4" />
            {t('retry')}
          </button>
        </div>
      </div>
    </section>
  )
}
