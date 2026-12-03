export * from './model'
export * from './source'
export * from './repository'
export * from './adapter'

// Presentation helpers live in `src/shared/ui`, not re-exported from `@/entities/media-coverage`:
// `getCoverageIcon` -> `@/shared/ui/media-coverage-icons`;
// `getCoverageGradient` -> `@/shared/ui/media-coverage-gradient`;
// `getCoverageBadgeStyle` -> `@/shared/ui/media-coverage-badge-style`;
// `getCoverageLanguageLabel` -> `@/shared/ui/media-coverage-language`.
