export * from './model'
export * from './source'
export * from './repository'
export * from './adapter'

// Presentation helpers live in `src/shared/ui`, not re-exported from `@/entities/supporters`:
// `getSupporterAccentBorder` -> `@/shared/ui/supporters-accent-border`;
// `getSupporterIconStyle` -> `@/shared/ui/supporters-icon-style`;
// `getSupporterIcon` -> `@/shared/ui/supporters-icons`;
// `getSupporterGradient` -> `@/shared/ui/supporters-gradient`.
