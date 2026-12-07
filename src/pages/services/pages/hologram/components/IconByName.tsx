import type { ReactNode } from 'react'

type IconByNameProps = {
  name: string
  icons: Record<string, ReactNode>
  fallback: ReactNode
}

/**
 * Resolves a named icon from a local map, falling back when the name is
 * unknown. Keeps the per-section icon maps declarative without repeating the
 * lookup/fallback boilerplate in every section.
 */
export default function IconByName({ name, icons, fallback }: IconByNameProps) {
  return <>{icons[name] || fallback}</>
}