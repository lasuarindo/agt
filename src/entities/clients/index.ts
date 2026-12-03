export * from './model'
export * from './source'
export * from './repository'
export * from './adapter'

// Compatible re-exports; presentation mapping lives in `src/shared/ui`.
export { getClientGradient } from '@/shared/ui/clients-gradient'
export { getClientIcon } from '@/shared/ui/clients-icons'
export { getClientBadgeStyle } from '@/shared/ui/clients-badge'
export { getClientBgColor, getClientTextColor, getClientBorderColor, getClientRingColor } from '@/shared/ui/clients-colors'
