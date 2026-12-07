import { Link } from 'react-router'
import {
  Award,
  ArrowUpRight,
  Barcode,
  ExternalLink,
  FileBadge,
  FileText,
  GlobeCheck,
  HelpCircle,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  PenTool,
  Phone,
  QrCode,
  ShieldCheck,
} from 'lucide-react'
import { getHQOffice } from '@/entities/offices'
import { useTranslation } from 'react-i18next'

export default function FooterMain() {
  const { t } = useTranslation('common')
  const currentYear = new Date().getFullYear()

  const footerSections = [
    {
      title: t('footer.sections.services'),
      links: [
        { label: t('footer.links.hologramSticker'), href: '/services/hologram' },
        { label: t('footer.links.tafetaLabel'), href: '/services/tafeta' },
      ],
    },
    {
      title: t('footer.sections.company'),
      links: [
        { label: t('footer.links.aboutUs'), href: '/about' },
        { label: t('footer.links.technology'), href: '/technology' },
        { label: t('footer.links.ourPartners'), href: '/partners' },
      ],
    },
    {
      title: t('footer.sections.resources'),
      links: [
        { label: t('footer.links.iso27000'), href: '^', icon: <ShieldCheck className="h-3.5 w-3.5" /> },
        { label: t('footer.links.iso18004'), href: '^', icon: <QrCode className="h-3.5 w-3.5" /> },
        { label: t('footer.links.gs1'), href: '^', icon: <Barcode className="h-3.5 w-3.5" /> },
        { label: t('footer.links.nib'), href: '^', icon: <PenTool className="h-3.5 w-3.5" /> },
        { label: t('footer.links.hki'), href: '^', icon: <FileBadge className="h-3.5 w-3.5" /> },
      ],
    },
    {
      title: t('footer.sections.help'),
      links: [
        { label: t('footer.links.contactUs'), href: '/contact', icon: <MessageCircle className="h-3.5 w-3.5" /> },
        { label: t('footer.links.privacyPolicy'), href: '/privacy-policy', icon: <Lock className="h-3.5 w-3.5" /> },
        { label: t('footer.links.terms'), href: '/term-condition', icon: <FileText className="h-3.5 w-3.5" /> },
        { label: t('footer.links.faq'), href: '/faq', icon: <HelpCircle className="h-3.5 w-3.5" /> },
      ],
    },
  ]

  const officeHQ = getHQOffice()

  const contactInfo = [
    {
      icon: <MapPin className="h-4 w-4" />,
      label: t('footer.contact.address'),
      value: officeHQ.address,
      href: officeHQ.mapsUrl,
    },
    {
      icon: <Phone className="h-4 w-4" />,
      label: t('footer.contact.phone'),
      value: officeHQ.phoneDisplay,
      href: officeHQ.phoneLink,
    },
    {
      icon: <Mail className="h-4 w-4" />,
      label: t('footer.contact.email'),
      value: officeHQ.email,
      href: `mailto:${officeHQ.email}`,
    },
  ]

  return (
    <footer className="border-t border-gold/30 bg-ink text-paper">
      <div className="wrap">
        {/* Colophon: brand statement, contact and one action */}
        <div className="border-b border-paper/15 py-14 md:py-20">
          <p className="text-[0.625rem] font-medium uppercase tracking-[0.18em] text-sand">
            {t('footer.since2017')} · Asia Pacific
          </p>
          <Link to="/" className="group mt-4 inline-flex flex-col items-start">
            <span className="text-[clamp(2.25rem,8vw,7rem)] font-normal leading-[0.95] tracking-[-0.04em] text-paper transition-colors duration-300 group-hover:text-gold">
              AuthenticGuards
            </span>
            <span className="mt-1 text-xs font-medium uppercase tracking-[0.2em] text-gold md:text-sm">
              Technology
            </span>
          </Link>
          <p className="mt-5 max-w-[52ch] text-sm leading-relaxed text-paper/70">
            {t('footer.description')}
          </p>

          <div className="mt-8 flex flex-col gap-6 border-t border-paper/15 pt-6 md:flex-row md:items-start md:justify-between">
            <div className="flex flex-wrap gap-x-8 gap-y-4">
              {contactInfo.map((item, idx) => (
                <a
                  key={idx}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="group flex min-h-11 items-start gap-2.5"
                >
                  <span className="mt-0.5 text-gold">{item.icon}</span>
                  <span className="min-w-0">
                    <span className="block text-[0.625rem] font-medium uppercase tracking-[0.16em] text-paper/50">
                      {item.label}
                    </span>
                    <span className="mt-0.5 block max-w-[28ch] text-sm leading-relaxed text-paper/80 transition-colors group-hover:text-gold">
                      {item.value}
                    </span>
                  </span>
                  {item.href.startsWith('http') && (
                    <ExternalLink aria-hidden="true" className="mt-1 h-3.5 w-3.5 shrink-0 text-paper/40" />
                  )}
                </a>
              ))}
            </div>

            <Link
              to="/contact"
              className="u-step inline-flex min-h-11 shrink-0 items-center gap-2 self-start border border-paper/30 px-4 py-2 text-sm font-medium text-paper transition-colors hover:border-gold hover:bg-paper/5"
            >
              {t('nav.contact')}
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-gold" />
            </Link>
          </div>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 border-b border-paper/15 py-12 md:grid-cols-4">
          {footerSections.map((section, idx) => (
            <div key={idx}>
              <p className="mb-4 text-[0.625rem] font-medium uppercase tracking-[0.18em] text-paper/50">
                {section.title}
              </p>
              <ul className="space-y-1">
                {section.links.map((link, linkIdx) => {
                  const isPlain = link.href.startsWith('^')

                  const content = (
                    <>
                      {'icon' in link && link.icon && (
                        <span className={isPlain ? 'text-paper/40' : 'text-gold/70 transition-colors group-hover:text-gold'}>
                          {link.icon}
                        </span>
                      )}
                      <span>{link.label}</span>
                      {!isPlain && (
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-3 w-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                        />
                      )}
                    </>
                  )

                  return (
                    <li
                      key={linkIdx}
                      className={
                        isPlain
                          ? 'text-sm text-paper/50'
                          : 'group text-sm text-paper/70 transition-colors duration-200 hover:text-gold'
                      }
                    >
                      {isPlain ? (
                        <div className="flex min-h-9 cursor-default items-center gap-2">{content}</div>
                      ) : (
                        <Link to={link.href} className="flex min-h-11 items-center gap-2">
                          {content}
                        </Link>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 py-6 text-xs text-paper/60 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-center lg:text-left">
            {t('footer.bottom.copyright', { year: currentYear })}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <Award aria-hidden="true" className="h-3.5 w-3.5 text-gold" />
              {t('footer.since2017')}
            </span>
            <span aria-hidden="true" className="h-3 w-px bg-paper/20" />
            <span className="inline-flex items-center gap-1.5">
              <GlobeCheck aria-hidden="true" className="h-3.5 w-3.5 text-gold" />
              {t('footer.madeInIndonesia')}
            </span>
            <span aria-hidden="true" className="h-3 w-px bg-paper/20" />
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5 text-gold" />
              {t('footer.bottom.pioneer')}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <Link to="/privacy-policy" className="inline-flex min-h-11 items-center transition-colors hover:text-gold">
              {t('footer.bottom.privacy')}
            </Link>
            <span aria-hidden="true" className="text-paper/30">•</span>
            <Link to="/term-condition" className="inline-flex min-h-11 items-center transition-colors hover:text-gold">
              {t('footer.bottom.terms')}
            </Link>
            <span aria-hidden="true" className="text-paper/30">•</span>
            <Link to="/faq" className="inline-flex min-h-11 items-center transition-colors hover:text-gold">
              {t('footer.bottom.faq')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
