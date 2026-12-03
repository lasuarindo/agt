import { Quote } from 'lucide-react'
import { Trans, useTranslation } from 'react-i18next'
import { Section } from '@/shared/ui/Section'

/**
 * `/about` section 01 `story` (paper). One idea: it began with concern.
 * `about.story` p1–p3 + a type-led quote block (`story.quote`, `quoteAuthor`,
 * `quoteRole`). Asymmetric split; framed pull-quote panel; no image.
 */
export default function StorySection() {
  const { t } = useTranslation('about')

  return (
    <Section
      id="story"
      index="01"
      eyebrow={t('story.eyebrow')}
      title={`${t('story.titlePre')} ${t('story.titleHighlight')}`}
      tone="paper"
    >
      <div className="grid gap-10 md:grid-cols-[1.5fr_1fr] md:gap-14">
        <div className="max-w-[62ch] space-y-4 text-base leading-relaxed text-muted md:text-lg">
          <p className="text-ink">{t('story.p1')}</p>
          <p>
            <Trans i18nKey="story.p2" ns="about" components={{ strong: <strong className="font-medium text-ink" />, em: <em /> }} />
          </p>
          <p>
            <Trans i18nKey="story.p3" ns="about" components={{ strong: <strong className="font-medium text-ink" /> }} />
          </p>
        </div>

        <figure className="rounded-[var(--radius-card)] border border-line bg-cream p-6 md:p-8">
          <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-paper text-gold-deep">
            <Quote className="h-5 w-5" />
          </span>
          <blockquote className="mt-5 text-lg font-normal leading-relaxed tracking-tight text-ink md:text-xl">
            {t('story.quote')}
          </blockquote>
          <figcaption className="mt-5 border-t border-line pt-4 text-sm text-muted">
            <span className="block font-medium text-ink">{t('story.quoteAuthor')}</span>
            {t('story.quoteRole')}
          </figcaption>
        </figure>
      </div>
    </Section>
  )
}
