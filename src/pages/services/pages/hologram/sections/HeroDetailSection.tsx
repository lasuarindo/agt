import { useTranslation } from 'react-i18next'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Button } from '@/shared/ui/Button'
import { PageHero } from '@/shared/ui/PageHero'
import type { ServiceData } from '@/pages/services/pages/hologram/types'

/**
 * Hologram detail hero. One idea: the flagship marking product. Statement hero
 * with the real stats docked under the hairline; two actions at most.
 */
export default function HeroDetailSection({ data }: { data: ServiceData }) {
  const { t } = useTranslation(['hologram', 'home'])
  const { hero } = data

  return (
    <PageHero
      id="hologram-hero"
      eyebrow={hero.badge}
      title={hero.title}
      lead={hero.description}
      motif={t('home:hero.since')}
      facts={(hero.stats as { value: string; label: string }[]).map((stat) => ({
        value: stat.value,
        label: stat.label,
      }))}
      actions={
        <>
          <Button to="/contact" icon={<ArrowRight aria-hidden="true" className="h-5 w-5" />}>
            {t('hologram:ui.consultFree')}
          </Button>
          <Button
            to="/services"
            variant="secondary"
            icon={<ArrowLeft aria-hidden="true" className="h-5 w-5" />}
          >
            {t('hologram:ui.backToServices')}
          </Button>
        </>
      }
    />
  )
}
