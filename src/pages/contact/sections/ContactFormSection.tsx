import { useState } from 'react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import {
  Building2,
  CheckCircle2,
  Handshake,
  HeadphonesIcon,
  HelpCircle,
  Loader2,
  Newspaper,
  Send,
  ShieldCheck,
} from 'lucide-react'
import type { OfficeProps } from '@/entities/offices'
import { Section } from '@/shared/ui/Section'

const FIELD_CLASS =
  'w-full min-h-11 rounded-[var(--radius-card)] border border-line bg-paper px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-gold-deep'

const LABEL_CLASS = 'text-xs font-medium uppercase tracking-[0.14em] text-gold-deep'

/**
 * Contact form. One idea: send a message to the selected office. Keeps every
 * field and the existing submit behaviour; the response-time and guarantee
 * panels sit beside it as supporting proof.
 */
export default function ContactFormSection({ activeOffice }: { activeOffice: OfficeProps }) {
  const { t } = useTranslation('contact')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    category: 'general',
    subject: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const categories = [
    { value: 'general', label: t('form.categories.0.label'), icon: <HelpCircle className="h-4 w-4" /> },
    { value: 'sales', label: t('form.categories.1.label'), icon: <Handshake className="h-4 w-4" /> },
    { value: 'support', label: t('form.categories.2.label'), icon: <HeadphonesIcon className="h-4 w-4" /> },
    { value: 'enterprise', label: t('form.categories.3.label'), icon: <Building2 className="h-4 w-4" /> },
    { value: 'media', label: t('form.categories.4.label'), icon: <Newspaper className="h-4 w-4" /> },
  ]

  const responseTimes = t('form.response', { returnObjects: true }) as { label: string; time: string }[]
  const guarantees = t('form.guarantee', { returnObjects: true }) as string[]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setSubmitStatus('success')
    setIsSubmitting(false)
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        company: '',
        phone: '',
        category: 'general',
        subject: '',
        message: '',
      })
      setSubmitStatus('idle')
    }, 3000)
  }

  return (
    <Section
      id="contact-form"
      eyebrow={t('form.eyebrow')}
      title={
        <>
          {t('form.titleTop')}{' '}
          <span className="text-gold-deep">{t('form.titleHighlight')}</span>
        </>
      }
      lead={t('form.desc', { city: activeOffice.city })}
      tone="paper"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Form */}
        <div className="lg:col-span-8">
          <form onSubmit={handleSubmit} className="space-y-6 border border-line bg-cream p-5 md:p-8">
            <div
              role="status"
              aria-live="polite"
              className={submitStatus === 'success' ? 'border border-line bg-paper p-4' : 'sr-only'}
            >
              {submitStatus === 'success' && (
                <div className="flex items-start gap-3">
                  <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" />
                  <div>
                    <p className="text-sm font-medium">{t('form.successTitle')}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {t('form.successDesc', { city: activeOffice.city })}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Category */}
            <fieldset>
              <legend className={LABEL_CLASS}>
                {t('form.categoryLabel')} <span aria-hidden="true">*</span>
              </legend>
              <div className="mt-3 grid grid-cols-2 gap-2 md:grid-cols-5">
                {categories.map((cat) => {
                  const selected = formData.category === cat.value
                  return (
                    <button
                      key={cat.value}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setFormData((prev) => ({ ...prev, category: cat.value }))}
                      className={`flex min-h-11 flex-col items-center justify-center gap-1.5 rounded-[var(--radius-card)] border px-2 py-2.5 text-center transition-colors duration-200 ${
                        selected
                          ? 'border-gold-deep bg-paper text-ink'
                          : 'border-line bg-paper/60 text-muted hover:border-gold hover:text-ink'
                      }`}
                    >
                      <span className={selected ? 'text-gold-deep' : ''}>{cat.icon}</span>
                      <span className="text-xs leading-tight">{cat.label}</span>
                    </button>
                  )
                })}
              </div>
            </fieldset>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="name" className={LABEL_CLASS}>
                  {t('form.nameLabel')} <span aria-hidden="true">*</span>
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className={FIELD_CLASS}
                  placeholder={t('form.namePlaceholder')}
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className={LABEL_CLASS}>
                  {t('form.emailLabel')} <span aria-hidden="true">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className={FIELD_CLASS}
                  placeholder={t('form.emailPlaceholder')}
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="company" className={LABEL_CLASS}>
                  {t('form.companyLabel')}
                </label>
                <input
                  id="company"
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className={FIELD_CLASS}
                  placeholder={t('form.companyPlaceholder')}
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="phone" className={LABEL_CLASS}>
                  {t('form.phoneLabel')}
                </label>
                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={FIELD_CLASS}
                  placeholder={t('form.phonePlaceholder')}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="subject" className={LABEL_CLASS}>
                {t('form.subjectLabel')} <span aria-hidden="true">*</span>
              </label>
              <input
                id="subject"
                type="text"
                name="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                className={FIELD_CLASS}
                placeholder={t('form.subjectPlaceholder')}
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className={LABEL_CLASS}>
                {t('form.messageLabel')} <span aria-hidden="true">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={6}
                value={formData.message}
                onChange={handleChange}
                className={`${FIELD_CLASS} resize-y`}
                placeholder={t('form.messagePlaceholder')}
              />
              <p className="text-right text-xs tabular-nums text-muted">
                {t('form.charCount', { n: formData.message.length })}
              </p>
            </div>

            <p className="flex items-start gap-2 border-t border-line pt-4 text-xs leading-relaxed text-muted">
              <ShieldCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
              <span>
                {t('form.privacyPrefix')}{' '}
                <Link to="/privacy-policy" className="font-medium text-gold-deep underline underline-offset-2">
                  {t('form.privacyLink')}
                </Link>
                {t('form.privacySuffix')}
              </span>
            </p>

            <button
              type="submit"
              disabled={isSubmitting || submitStatus === 'success'}
              className="u-step inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[var(--radius-card)] bg-ink px-6 py-3 text-sm font-medium text-paper hover:bg-gold-deep disabled:pointer-events-none disabled:opacity-60 md:text-base"
            >
              {isSubmitting ? (
                <>
                  <Loader2 aria-hidden="true" className="h-5 w-5 animate-spin" />
                  {t('form.sending')}
                </>
              ) : submitStatus === 'success' ? (
                <>
                  <CheckCircle2 aria-hidden="true" className="h-5 w-5" />
                  {t('form.sent')}
                </>
              ) : (
                <>
                  {t('form.submit', { city: activeOffice.city })}
                  <Send aria-hidden="true" className="h-4 w-4" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Supporting panels */}
        <aside className="space-y-4 lg:col-span-4">
          <div className="border border-line bg-paper p-6">
            <div className="flex items-center gap-2 border-b border-line pb-4">
              <span aria-hidden="true" className="h-2 w-2 bg-gold" />
              <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-gold-deep">
                {t('form.activeTeam')}
              </h3>
            </div>
            <p className="mt-4 text-xl tracking-tight">{t('form.responseTitle')}</p>
            <dl className="mt-4 divide-y divide-line text-sm">
              {responseTimes.map((item) => (
                <div key={item.label} className="flex items-baseline justify-between gap-3 py-2.5">
                  <dt className="text-muted">{item.label}</dt>
                  <dd className="shrink-0 tabular-nums">{item.time}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="border border-line bg-paper p-6">
            <h3 className="flex items-center gap-2 border-b border-line pb-4 text-xs font-medium uppercase tracking-[0.16em] text-gold-deep">
              <ShieldCheck aria-hidden="true" className="h-4 w-4" />
              {t('form.guaranteeTitle')}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              {guarantees.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </Section>
  )
}
