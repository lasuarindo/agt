import { Quote } from 'lucide-react'
import { Trans, useTranslation } from 'react-i18next'
import { Section } from '@/ui/Section'

/**
 * `/about` section 01 `story` (paper). One idea: it began with concern.
 * `about.story` p1–p3 + a type-led quote block (`story.quote`, `quoteAuthor`,
 * `quoteRole`). No image slot: quote is type-led.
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
      <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:gap-14">
        <div className="max-w-[62ch] space-y-4 text-base leading-relaxed text-muted md:text-lg">
          <p>{t('story.p1')}</p>
          <p>
            <Trans i18nKey="story.p2" ns="about" components={{ strong: <strong className="font-medium text-ink" />, em: <em /> }} />
          </p>
          <p>
            <Trans i18nKey="story.p3" ns="about" components={{ strong: <strong className="font-medium text-ink" /> }} />
          </p>
        </div>

        <figure className="border-l-2 border-gold pl-6 md:pl-8">
          <Quote aria-hidden="true" className="h-6 w-6 text-gold" />
          <blockquote className="mt-3 text-lg font-normal leading-relaxed tracking-tight text-ink md:text-xl">
            {t('story.quote')}
          </blockquote>
          <figcaption className="mt-4 text-sm text-muted">
            <span className="font-medium text-ink">{t('story.quoteAuthor')}</span>, {t('story.quoteRole')}
          </figcaption>
        </figure>
      </div>
    </Section>
  )
}
