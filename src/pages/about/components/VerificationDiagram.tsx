import { useTranslation } from 'react-i18next'
import { ShieldCheck } from 'lucide-react'

/**
 * Verification specimen: three real layers on one thread, no invented outcome.
 * `L04` scan → `L01` server check → `L05` label integrity, with the real limit note.
 */
export function VerificationDiagram() {
  const { t } = useTranslation('home')

  const steps = [
    { code: 'L04', title: t('technologySection.feat4Title'), desc: t('technologySection.feat4Desc') },
    { code: 'L01', title: t('technologySection.feat1Title'), desc: t('technologySection.feat1Desc') },
    { code: 'L05', title: t('technologySection.feat5Title'), desc: t('technologySection.feat5Desc') },
  ]

  return (
    <div className="border-y border-line bg-paper text-ink">
      <div className="wrap py-10 md:py-14">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-6 items-center border border-line px-2 text-xs font-medium tabular-nums text-gold-deep">
            AG
          </span>
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-gold-deep">
            {t('technologySection.feat4Title')}
          </span>
          <span aria-hidden="true" className="h-px flex-1 bg-line" />
        </div>

        <ol className="relative mt-10 grid gap-8 md:mt-12 md:grid-cols-3 md:gap-0">
          <span
            aria-hidden="true"
            className="absolute left-4 top-0 h-full w-px bg-line md:left-0 md:top-4 md:h-px md:w-full"
          />

          {steps.map((step, position) => (
            <li key={step.code} className="relative pl-12 md:pl-0 md:pr-10">
              <span className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center border border-gold bg-cream text-gold-deep md:top-0">
                <span aria-hidden="true" className="h-2 w-2 rotate-45 bg-gold-deep" />
              </span>

              <div className="md:mt-14">
                <div className="flex items-baseline gap-3">
                  <span className="text-xs font-medium tabular-nums tracking-[0.16em] text-gold-deep">
                    {step.code}
                  </span>
                  <span className="text-[0.625rem] font-medium uppercase tracking-[0.18em] text-muted">
                    0{position + 1}
                  </span>
                </div>
                <h3 className="mt-1 text-xl font-normal tracking-tight">{step.title}</h3>
                <p className="mt-2 max-w-[34ch] text-sm leading-relaxed text-muted">{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-10 flex items-start gap-2 border-t border-line pt-4 text-xs leading-relaxed text-muted md:mt-14">
          <ShieldCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
          {t('homeContent.verificationLimit')}
        </p>
      </div>
    </div>
  )
}
