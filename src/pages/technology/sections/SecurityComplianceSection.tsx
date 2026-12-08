import { useTranslation } from 'react-i18next'
import { Lock, ShieldCheck } from 'lucide-react'
import { Section } from '@/shared/ui/Section'

interface Cert {
  title: string
  desc: string
}

/** Security posture: the protection statement and the two stated standards. */
export default function SecurityComplianceSection() {
  const { t } = useTranslation('technology')
  const certs = t('security.certs', { returnObjects: true }) as Cert[]

  return (
    <Section
      id="security"
      eyebrow={t('security.eyebrow')}
      title={`${t('security.titlePre')} ${t('security.titleHighlight')}`}
      lead={t('security.desc')}
      tone="cream"
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
        <div className="border border-line bg-paper p-6 md:p-8">
          <Lock aria-hidden="true" className="h-5 w-5 text-gold-deep" />
          <h3 className="mt-4 text-xl tracking-tight md:text-2xl">{t('security.protectionTitle')}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
            {t('security.protectionDesc')}
          </p>
        </div>

        <ul className="border-t border-line">
          {certs.map((cert) => (
            <li key={cert.title} className="border-b border-line py-6 first:pt-0">
              <div className="flex items-baseline gap-3">
                <ShieldCheck aria-hidden="true" className="h-4 w-4 shrink-0 text-gold-deep" />
                <h3 className="text-lg tracking-tight tabular-nums md:text-xl">{cert.title}</h3>
              </div>
              <p className="mt-2 max-w-[62ch] pl-7 text-sm leading-relaxed text-muted">{cert.desc}</p>
            </li>
          ))}
          <li className="border-b border-line py-6">
            <p className="text-[0.625rem] font-medium uppercase tracking-[0.14em] text-gold-deep">
              {t('security.additionalTitle')}
            </p>
            <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-muted">
              {t('security.additionalDesc')}
            </p>
          </li>
        </ul>
      </div>
    </Section>
  )
}
