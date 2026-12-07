import { useState } from 'react'
import { Link } from 'react-router'
import { motion, AnimatePresence } from 'motion/react'
import { useTranslation } from 'react-i18next'
import {
  Send,
  ShieldCheck,
  CheckCircle2,
  Loader2,
  HelpCircle,
  Handshake,
  HeadphonesIcon,
  Building2,
  Newspaper
} from 'lucide-react'
import type { OfficeProps } from '@/entities/offices'

// ============================================================================
// CONTACT FORM SECTION
// ============================================================================
export default function ContactFormSection({ activeOffice }: { activeOffice: OfficeProps }) {
  const { t } = useTranslation('contact')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    category: 'general',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const categories = [
    { value: 'general', label: t('form.categories.0.label'), icon: <HelpCircle className="w-4 h-4" /> },
    { value: 'sales', label: t('form.categories.1.label'), icon: <Handshake className="w-4 h-4" /> },
    { value: 'support', label: t('form.categories.2.label'), icon: <HeadphonesIcon className="w-4 h-4" /> },
    { value: 'enterprise', label: t('form.categories.3.label'), icon: <Building2 className="w-4 h-4" /> },
    { value: 'media', label: t('form.categories.4.label'), icon: <Newspaper className="w-4 h-4" /> }
  ]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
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
        message: ''
      })
      setSubmitStatus('idle')
    }, 3000)
  }

  return (
    <section className="py-16 md:py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#8C6F3D]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left: Info Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-4 space-y-6"
          >
            <div>
              <div className="inline-flex items-center gap-2 bg-[#FAF8F5] border border-[#E8D09E]/40 px-4 py-2 rounded-full mb-4">
                <Send className="w-4 h-4 text-[#8C6F3D]" />
                <span className="text-xs font-bold text-[#8C6F3D] uppercase tracking-widest">
                  {t('form.eyebrow')}
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#1A1A1A] leading-tight tracking-tight mb-4">
                {t('form.titleTop')} <br />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-[#8C6F3D] to-[#C5A059]">
                  {t('form.titleHighlight')}
                </span>
              </h2>
              <p className="text-gray-600 leading-relaxed">
                {t('form.desc', { city: activeOffice.city })}
              </p>
            </div>

            {/* Response Time Card */}
            <div className="bg-linear-to-br from-[#1A1A1A] to-[#2a2a2a] rounded-3xl p-6 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#C5A059]/10 rounded-full blur-3xl" />
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                    {t('form.activeTeam')}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-4">{t('form.responseTitle')}</h3>
                <div className="space-y-3">
                  {(t('form.response', { returnObjects: true }) as { label: string; time: string }[]).map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10">
                      <span className="text-sm text-gray-300">{item.label}</span>
                      <span className="text-sm font-bold text-[#E8D09E]">{item.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="bg-[#FAF8F5] rounded-3xl p-6 border border-[#E8D09E]/30 shadow-sm">
              <h4 className="font-bold text-[#1A1A1A] mb-4 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                {t('form.guaranteeTitle')}
              </h4>
              <div className="space-y-3">
                {(t('form.guarantee', { returnObjects: true }) as string[]).map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-8"
          >
            <div className="bg-[#FAF8F5] border border-[#E8D09E]/30 rounded-3xl p-6 md:p-10 shadow-sm">
              <AnimatePresence>
                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden mb-6"
                  >
                    <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 flex items-start gap-4">
                      <div className="p-3 bg-emerald-100 text-emerald-700 rounded-xl shrink-0">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-emerald-900 mb-1">{t('form.successTitle')}</h4>
                        <p className="text-sm text-emerald-800 leading-relaxed">
                          {t('form.successDesc', { city: activeOffice.city })}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Category Selection */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">
                    {t('form.categoryLabel')} <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                    {categories.map(cat => (
                      <button
                        key={cat.value}
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, category: cat.value }))}
                        className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all ${
                          formData.category === cat.value
                            ? 'border-[#C5A059] bg-[#E8D09E]/10 text-[#8C6F3D]'
                            : 'border-gray-200 hover:border-[#E8D09E]/50 text-gray-600 bg-white'
                        }`}
                      >
                        {cat.icon}
                        <span className="text-xs font-semibold text-center">{cat.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name & Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-sm font-semibold text-gray-700">
                      {t('form.nameLabel')} <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#8C6F3D] focus:ring-2 focus:ring-[#E8D09E]/50 outline-none transition-all bg-white"
                      placeholder={t('form.namePlaceholder')}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-sm font-semibold text-gray-700">
                      {t('form.emailLabel')} <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#8C6F3D] focus:ring-2 focus:ring-[#E8D09E]/50 outline-none transition-all bg-white"
                      placeholder={t('form.emailPlaceholder')}
                    />
                  </div>
                </div>

                {/* Company & Phone */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="company" className="text-sm font-semibold text-gray-700">
                      {t('form.companyLabel')}
                    </label>
                    <input
                      id="company"
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#8C6F3D] focus:ring-2 focus:ring-[#E8D09E]/50 outline-none transition-all bg-white"
                      placeholder={t('form.companyPlaceholder')}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="phone" className="text-sm font-semibold text-gray-700">
                      {t('form.phoneLabel')}
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#8C6F3D] focus:ring-2 focus:ring-[#E8D09E]/50 outline-none transition-all bg-white"
                      placeholder={t('form.phonePlaceholder')}
                    />
                  </div>
                </div>

                {/* Subject */}
                <div className="space-y-1.5">
                  <label htmlFor="subject" className="text-sm font-semibold text-gray-700">
                    {t('form.subjectLabel')} <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="subject"
                    type="text"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#8C6F3D] focus:ring-2 focus:ring-[#E8D09E]/50 outline-none transition-all bg-white"
                    placeholder={t('form.subjectPlaceholder')}
                  />
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-sm font-semibold text-gray-700">
                    {t('form.messageLabel')} <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#8C6F3D] focus:ring-2 focus:ring-[#E8D09E]/50 outline-none transition-all bg-white resize-none"
                    placeholder={t('form.messagePlaceholder')}
                  />
                  <p className="text-xs text-gray-500 text-right">
                    {t('form.charCount', { n: formData.message.length })}
                  </p>
                </div>

                {/* Privacy Notice */}
                <div className="flex items-start gap-2 p-4 bg-white rounded-xl border border-[#E8D09E]/30">
                  <ShieldCheck className="w-4 h-4 text-[#8C6F3D] shrink-0 mt-0.5" />
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {t('form.privacyPrefix')}{' '}
                    <Link to="/privacy-policy" className="text-[#8C6F3D] font-semibold hover:underline">
                      {t('form.privacyLink')}
                    </Link>{' '}
                    {t('form.privacySuffix')}
                  </p>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting || submitStatus === 'success'}
                  className="w-full flex items-center justify-center gap-2 bg-[#1A1A1A] text-white font-bold py-4 rounded-xl hover:bg-[#8C6F3D] disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-[#8C6F3D]/30 hover:-translate-y-0.5 active:translate-y-0"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>{t('form.sending')}</span>
                    </>
                  ) : submitStatus === 'success' ? (
                    <>
                      <CheckCircle2 className="w-5 h-5" />
                      <span>{t('form.sent')}</span>
                    </>
                  ) : (
                    <>
                      <span>{t('form.submit', { city: activeOffice.city })}</span>
                      <Send className="w-5 h-5" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}