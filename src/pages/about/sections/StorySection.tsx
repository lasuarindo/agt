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
      rule="short"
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

        <figure className="border-l border-gold pl-6 md:pl-8">
          <blockquote className="text-xl font-normal leading-snug tracking-tight text-ink md:text-2xl lg:text-3xl">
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
