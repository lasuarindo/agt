export * from './model'
export * from './source'
export * from './repository'
export * from './adapter'

// Compatible re-exports; presentation mapping lives in `src/shared/ui`.
export { getCoverageIcon } from '@/shared/ui/media-coverage-icons'
export { getCoverageGradient } from '@/shared/ui/media-coverage-gradient'
export { getCoverageBadgeStyle } from '@/shared/ui/media-coverage-badge-style'
export { getCoverageLanguageLabel } from '@/shared/ui/media-coverage-language'
