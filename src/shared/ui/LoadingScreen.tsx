interface LoadingScreenProps {
  label: string
  fullScreen?: boolean
}

/** Brand loading placeholder: serial stamp plus a sweeping gold hairline. */
export function LoadingScreen({ label, fullScreen = false }: LoadingScreenProps) {
  return (
    <div
      className={`flex ${fullScreen ? 'min-h-screen' : 'min-h-[60vh]'} items-center justify-center bg-cream px-6 text-ink`}
    >
      <div role="status" aria-live="polite" className="w-full max-w-sm">
        <div className="flex items-baseline justify-between gap-4">
          <span className="inline-flex h-7 items-center border border-line px-2 text-xs font-medium tabular-nums text-gold-deep">
            AG
          </span>
          <span className="text-[0.625rem] font-medium uppercase tracking-[0.18em] text-muted">
            2017 / Asia Pacific
          </span>
        </div>

        <div aria-hidden="true" className="relative mt-5 h-px overflow-hidden bg-line">
          <span className="ag-load absolute inset-y-0 left-0 w-1/3 bg-gold-deep" />
        </div>

        <p className="mt-4 text-xs font-medium uppercase tracking-[0.18em] text-gold-deep">{label}</p>
      </div>
    </div>
  )
}
