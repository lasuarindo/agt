import type { TFunction } from 'i18next'

export interface ProcessStep {
  title: string
  desc: string
  duration: string
  highlight?: boolean
}

export interface ProcessSupport {
  title: string
  desc: string
}

export interface ProcessContent {
  eyebrow: string
  title: string
  lead: string
  steps: ProcessStep[]
  milestone: string
  supportTitle: string
  supportSubtitle: string
  support: ProcessSupport[]
  totalLabel: string
  totalValue: string
  startConsult: string
}

export interface ProcessVariantProps {
  /** Section id; the preview passes a unique one per variant. */
  id?: string
}

/** One reader for the `process` block so every layout shows the same facts. */
export function getProcessContent(t: TFunction): ProcessContent {
  return {
    eyebrow: t('process.eyebrow'),
    title: `${t('process.titlePre')} ${t('process.titleHighlight')}`,
    lead: t('process.subtitle'),
    steps: t('process.steps', { returnObjects: true }) as ProcessStep[],
    milestone: t('process.milestone'),
    supportTitle: `${t('process.supportTitle')} ${t('process.supportHighlight')}`,
    supportSubtitle: t('process.supportSubtitle'),
    support: t('process.support', { returnObjects: true }) as ProcessSupport[],
    totalLabel: t('process.totalTimeLabel'),
    totalValue: t('process.totalTimeValue'),
    startConsult: t('process.startConsult'),
  }
}
