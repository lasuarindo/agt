import type { ReactNode } from 'react'
import { AlertCircle, AlertTriangle, CheckCircle2 } from 'lucide-react'

const STYLES = {
  info: { icon: AlertCircle, border: 'border-line' },
  warning: { icon: AlertTriangle, border: 'border-gold' },
  success: { icon: CheckCircle2, border: 'border-ink/30' },
  important: { icon: AlertCircle, border: 'border-gold-deep' },
} as const

/**
 * Inline note inside the terms. Type is carried by the icon and the border, never
 * by colour alone; the ground stays cream.
 */
export default function CalloutBox({ type = 'info', title, children }: {
  type?: 'info' | 'warning' | 'success' | 'important'
  title?: string
  children: ReactNode
}) {
  const style = STYLES[type] ?? STYLES.info
  const Icon = style.icon

  return (
    <aside className={`my-6 border ${style.border} bg-cream p-5`}>
      <div className="flex items-start gap-3">
        <Icon aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" />
        <div className="min-w-0 flex-1">
          {title && (
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-gold-deep">{title}</p>
          )}
          <div className={`text-sm leading-relaxed text-muted ${title ? 'mt-2' : ''}`}>{children}</div>
        </div>
      </div>
    </aside>
  )
}
