/**
 * Shared local types for the Technology page.
 * `MarkingOption` describes a single card rendered by
 * `MarkingDevelopmentSection`.
 */
export interface MarkingOption {
  icon: React.ReactNode
  title: string
  desc: string
  status: 'active' | 'coming-soon'
  gradient?: string
  iconBg?: string
  iconColor?: string
  accentBorder?: string
  note?: string
}