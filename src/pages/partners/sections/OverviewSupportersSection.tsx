import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ArrowUpRight } from 'lucide-react'
import { getSupportersData } from '@/entities/supporters'
import { Section } from '@/shared/ui/Section'

/** Real strategic partner marks, name and tagline; no invented logos. */
function SupporterMark({
  supporter,
}: {
  supporter: ReturnType<typeof getSupportersData>[number]
}) {
  const [failed, setFailed] = useState(false)

  return (
    <li className="bg-paper">
      <a
        href={supporter.website || undefined}
        target={supporter.website ? '_blank' : undefined}
        rel={supporter.website ? 'noopener noreferrer' : undefined}
        className="group flex h-full min-h-32 flex-col items-start justify-between gap-4 p-5 transition-colors duration-200 hover:bg-cream"
      >
        <span className="flex h-10 items-center">
          {supporter.logo && !failed ? (
            <img
              src={supporter.logo}
              alt={supporter.name}
              decoding="async"
              onError={() => setFailed(true)}
              className="max-h-10 max-w-[8rem] object-contain opacity-60 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
            />
          ) : (
            <span
              aria-hidden="true"
              className="flex h-10 w-10 items-center justify-center border border-gold/40 text-sm font-medium text-gold-deep"
            >
              {supporter.initial}
            </span>
          )}
        </span>

        <span className="w-full">
          <span className="flex items-center justify-between gap-3">
            <span className="text-sm font-medium tracking-tight">{supporter.name}</span>
            {supporter.website && (
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 shrink-0 text-gold-deep transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            )}
          </span>
          <span className="mt-1 block text-[0.625rem] uppercase tracking-[0.14em] text-muted">
            {supporter.tagline}
          </span>
        </span>
      </a>
    </li>
  )
}

/**
 * Strategic partners on `/partners`: one idea, real marks only. Replaces the
 * three old visual variants with the one the page actually used.
 */
export function SupportersSimpleOverviewSection() {
  const { t } = useTranslation('overview')
  const supporters = getSupportersData(t)

  return (
    <Section
      id="supporters"
      eyebrow={t('supporters.eyebrow')}
      title={t('supporters.title')}
      tone="paper"
    >
      <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {supporters.map((supporter) => (
          <SupporterMark key={supporter.id} supporter={supporter} />
        ))}
      </ul>
    </Section>
  )
}
