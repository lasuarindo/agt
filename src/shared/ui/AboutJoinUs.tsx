import type { LucideIcon } from 'lucide-react'
import { ArrowRight, Handshake, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import type { TFunction } from 'i18next'
import { Button } from '@/shared/ui/Button'
import { Section } from '@/shared/ui/Section'

// ============================================================================
// TYPES
// ============================================================================
type CTAVariant = 'default' | 'home' | 'about' | 'partner'

type CTAContent = {
  badgeIcon: LucideIcon
  badgeText: string
  titleLine1: string
  titleLine2: string
  description: string
  primaryCta: { text: string; to: string }
  secondaryCta: { text: string; to: string; icon: LucideIcon }
  benefits: string[]
}

type AboutJoinUsCTAProps = {
  variant?: CTAVariant
  customContent?: Partial<CTAContent>
}

// ============================================================================
// VARIANT CONTENT (text from i18n, icons & links in code)
// ============================================================================
const primaryLinks: Record<CTAVariant, string> = {
  default: '/contact',
  home: '/contact',
  about: '/contact',
  partner: '/partner-registration'
}

const secondaryLinks: Record<CTAVariant, string> = {
  default: '/services',
  home: '/services',
  about: '/about',
  partner: '/partners'
}

const getVariantContent = (t: TFunction, variant: CTAVariant, customContent?: Partial<CTAContent>): CTAContent => {
  const base: CTAContent = {
    badgeIcon: Handshake,
    badgeText: t(`aboutJoinUs.${variant}.badgeText`),
    titleLine1: t(`aboutJoinUs.${variant}.titleLine1`),
    titleLine2: t(`aboutJoinUs.${variant}.titleLine2`),
    description: t(`aboutJoinUs.${variant}.description`),
    primaryCta: { text: t(`aboutJoinUs.${variant}.primaryCtaText`), to: primaryLinks[variant] },
    secondaryCta: { text: t(`aboutJoinUs.${variant}.secondaryCtaText`), to: secondaryLinks[variant], icon: ShieldCheck },
    benefits: t(`aboutJoinUs.${variant}.benefits`, { returnObjects: true }) as string[]
  }
  return { ...base, ...customContent }
}

// ============================================================================
// COMPONENT
// ============================================================================
export default function AboutJoinUsCTA({
  variant = 'default',
  customContent,
}: AboutJoinUsCTAProps = {}) {
  const { t } = useTranslation('common')
  const content: CTAContent = getVariantContent(t, variant, customContent)
  const BadgeIcon = content.badgeIcon

  return (
    <Section
      id="join-us"
      eyebrow={content.badgeText}
      title={
        <>
          {content.titleLine1} <span className="text-sand">{content.titleLine2}</span>
        </>
      }
      lead={content.description}
      tone="ink-soft"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <Button
          to={content.primaryCta.to}
          variant="secondary"
          icon={<ArrowRight aria-hidden="true" className="h-5 w-5" />}
        >
          {content.primaryCta.text}
        </Button>

        <Link
          to={content.secondaryCta.to}
          className="u-underline inline-flex min-h-11 items-center gap-2 self-start text-sm font-medium text-sand hover:text-paper"
        >
          <BadgeIcon aria-hidden="true" className="h-4 w-4" />
          {content.secondaryCta.text}
        </Link>
      </div>

      <ul className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-sand/40 pt-4 text-xs font-medium uppercase tracking-[0.16em] text-sand">
        {content.benefits.map((benefit) => (
          <li key={benefit} className="inline-flex items-center gap-3">
            <span aria-hidden="true" className="h-1 w-1 bg-gold" />
            {benefit}
          </li>
        ))}
      </ul>
    </Section>
  )
}
