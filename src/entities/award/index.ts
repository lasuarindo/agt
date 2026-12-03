export * from './model'
export * from './source'
export * from './repository'
export * from './adapter'

// Compatible re-exports; presentation mapping lives in `src/shared/ui`.
export { getAwardIcon } from '@/shared/ui/award-icons'
export { getAwardGradient, getAwardBadgeStyle } from '@/shared/ui/award-styles'
