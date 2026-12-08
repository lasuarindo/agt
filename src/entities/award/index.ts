export * from './model'
export * from './source'
export * from './repository'
export * from './adapter'

// Presentation helpers live in `src/shared/ui`, not re-exported from `@/entities/award`:
// `getAwardIcon` -> `@/shared/ui/award-icons`; `getAwardGradient`, `getAwardBadgeStyle` -> `@/shared/ui/award-styles`.
