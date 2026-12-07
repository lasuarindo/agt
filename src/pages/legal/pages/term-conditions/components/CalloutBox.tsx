import type { ReactNode } from 'react'
import { AlertCircle, AlertTriangle, CheckCircle2 } from 'lucide-react'

// ============================================================================
// CALLOUT BOX
// ============================================================================
export default function CalloutBox({ type = 'info', title, children }: {
  type?: 'info' | 'warning' | 'success' | 'important'
  title?: string
  children: ReactNode
}) {
  const styles = {
    info: { bg: 'bg-blue-50', border: 'border-blue-200', icon: <AlertCircle className="w-5 h-5 text-blue-600" />, titleColor: 'text-blue-900', textColor: 'text-blue-800' },
    warning: { bg: 'bg-amber-50', border: 'border-amber-200', icon: <AlertTriangle className="w-5 h-5 text-amber-600" />, titleColor: 'text-amber-900', textColor: 'text-amber-800' },
    success: { bg: 'bg-emerald-50', border: 'border-emerald-200', icon: <CheckCircle2 className="w-5 h-5 text-emerald-600" />, titleColor: 'text-emerald-900', textColor: 'text-emerald-800' },
    important: { bg: 'bg-red-50', border: 'border-red-200', icon: <AlertCircle className="w-5 h-5 text-red-600" />, titleColor: 'text-red-900', textColor: 'text-red-800' }
  }
  const style = styles[type]

  return (
    <div className={`${style.bg} ${style.border} border rounded-2xl p-5 my-6`}>
      <div className="flex items-start gap-3">
        <div className="shrink-0 mt-0.5">{style.icon}</div>
        <div className="flex-1">
          {title && <h4 className={`font-bold ${style.titleColor} mb-2`}>{title}</h4>}
          <div className={`text-sm ${style.textColor} leading-relaxed`}>{children}</div>
        </div>
      </div>
    </div>
  )
}
