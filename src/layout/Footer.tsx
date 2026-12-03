import { Link } from 'react-router'
import {
  ShieldCheck,
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
  Award,
  ExternalLink,
  HelpCircle,
  FileText,
  MessageCircle,
  Lock,
  GlobeCheck,
  QrCode,
  Barcode,
  PenTool,
  FileBadge
} from 'lucide-react'
import appLogo from "/favicon.ico"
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
      ]
    },
    {
      title: t('footer.sections.company'),
      links: [
        { label: t('footer.links.aboutUs'), href: '/about' },
        { label: t('footer.links.technology'), href: '/technology' },
        { label: t('footer.links.ourPartners'), href: '/partners' },
      ]
    },
    {
      title: t('footer.sections.resources'),
      links: [
        { label: t('footer.links.iso27000'), href: '^', icon: <ShieldCheck className="w-3.5 h-3.5" /> },
        { label: t('footer.links.iso18004'), href: '^', icon: <QrCode className="w-3.5 h-3.5" /> },
        { label: t('footer.links.gs1'), href: '^', icon: <Barcode className="w-3.5 h-3.5" /> },
        { label: t('footer.links.nib'), href: '^', icon: <PenTool className="w-3.5 h-3.5" /> },
        { label: t('footer.links.hki'), href: '^', icon: <FileBadge className="w-3.5 h-3.5" /> }
      ]
    },
    {
      title: t('footer.sections.help'),
      links: [
        { label: t('footer.links.contactUs'), href: '/contact', icon: <MessageCircle className="w-3 h-3" /> },
        { label: t('footer.links.privacyPolicy'), href: '/privacy-policy', icon: <Lock className="w-3 h-3" /> },
        { label: t('footer.links.terms'), href: '/term-condition', icon: <FileText className="w-3 h-3" /> },
        { label: t('footer.links.faq'), href: '/faq', icon: <HelpCircle className="w-3 h-3" /> },
      ]
    }
  ]

  const officeHQ = getHQOffice()

  const contactInfo = [
    {
      icon: <MapPin className="w-4 h-4" />,
      label: t('footer.contact.address'),
      value: officeHQ.address,
      href: officeHQ.mapsUrl
    },
    {
      icon: <Phone className="w-4 h-4" />,
      label: t('footer.contact.phone'),
      value: officeHQ.phoneDisplay,
      href: officeHQ.phoneLink
    },
    {
      icon: <Mail className="w-4 h-4" />,
      label: t('footer.contact.email'),
      value: officeHQ.email,
      href: `mailto:${officeHQ.email}`
    }
  ]

  const trustBadges = [
    { label: t('footer.since2017'), icon: <Award className="w-3.5 h-3.5" /> },
    { label: t('footer.madeInIndonesia'), icon: <GlobeCheck className="w-3.5 h-3.5" /> }
  ]

  // Smooth scroll handler untuk anchor links; hormati prefers-reduced-motion.
  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const targetId = href.slice(1)
    const element = document.getElementById(targetId)

    if (element) {
      const headerOffset = 80
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.scrollY - headerOffset
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      window.scrollTo({
        top: offsetPosition,
        behavior: reduceMotion ? 'auto' : 'smooth'
      })
    }
  }

  return (
    <footer className="bg-ink text-paper">
      <div className="wrap py-16 md:py-20">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 gap-10 border-b border-paper/15 pb-12 lg:grid-cols-12 lg:gap-12">
          {/* Brand Column */}
          <div className="space-y-6 lg:col-span-5">
            {/* Logo + Brand Name */}
            <Link to="/" className="group inline-flex min-h-11 items-center gap-3">
              <div className="h-11 w-11 transition-transform duration-300 group-hover:scale-105">
                <img src={appLogo} alt="AuthenticGuards Logo" className="h-full w-full object-contain" />
              </div>
              <div className="flex flex-col">
                <p className="text-base font-medium leading-tight text-paper transition-colors group-hover:text-gold">
                  AuthenticGuards
                </p>
                <p className="text-[10px] font-medium uppercase tracking-widest leading-tight text-gold">
                  Technology
                </p>
              </div>
            </Link>

            <p className="max-w-md text-sm leading-relaxed text-paper/75">
              {t('footer.description')}
            </p>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-2 pt-2">
              {trustBadges.map((badge, idx) => (
                <div
                  key={idx}
                  className="inline-flex items-center gap-1.5 rounded-full border border-paper/20 bg-paper/5 px-3 py-1.5 text-xs text-paper/80"
                >
                  <span className="text-gold">{badge.icon}</span>
                  <span>{badge.label}</span>
                </div>
              ))}
            </div>

            {/* Contact Info */}
            <div className="space-y-3 border-t border-paper/15 pt-4">
              {contactInfo.map((item, idx) => (
                <a
                  key={idx}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="group flex min-h-11 items-start gap-3"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-card bg-paper/5 text-gold transition-colors group-hover:bg-gold/10">
                    {item.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="mb-0.5 text-[10px] font-medium uppercase tracking-wider text-paper/60">
                      {item.label}
                    </p>
                    <p className="break-words text-sm leading-relaxed text-paper/80 transition-colors group-hover:text-gold">
                      {item.value}
                    </p>
                  </div>
                  {item.href.startsWith('http') && (
                    <ExternalLink className="mt-1 h-3.5 w-3.5 shrink-0 text-paper/60" />
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:col-span-7">
            {footerSections.map((section, idx) => (
              <div key={idx}>
                <h4 className="mb-5 text-sm font-medium uppercase tracking-wider text-paper">
                  {section.title}
                </h4>
                <ul className="space-y-3">
                  {section.links.map((link, linkIdx) => {
                    const isPlain = link.href.startsWith('^');
                    const isAnchor = link.href.startsWith('#');

                    const LinkContent = (
                      <>
                        {'icon' in link && link.icon && (
                          <span className="text-gold/70 transition-colors group-hover:text-gold">
                            {link.icon}
                          </span>
                        )}
                        <span>{link.label}</span>
                        {!isPlain && (
                          <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                        )}
                      </>
                    );

                    const baseClass = "flex min-h-11 w-full items-center gap-1.5";

                    return (
                      <li
                        key={linkIdx}
                        className="text-sm text-paper/70 transition-colors duration-200 hover:text-gold group"
                      >
                        {isPlain ? (
                          <div className={`${baseClass} cursor-default`}>
                            {LinkContent}
                          </div>
                        ) : isAnchor ? (
                          <a
                            href={link.href}
                            onClick={(e) => handleAnchorClick(e, link.href)}
                            className={baseClass}
                          >
                            {LinkContent}
                          </a>
                        ) : (
                          <Link
                            to={link.href}
                            className={baseClass}
                          >
                            {LinkContent}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-center text-xs text-paper/60 md:text-left">
              {t('footer.bottom.copyright', { year: currentYear })}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-paper/60">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-3.5 w-3.5 text-gold" />
                <span>{t('footer.bottom.pioneer')}</span>
              </div>
              <div className="hidden h-4 w-px bg-paper/20 md:block" />
              <div className="flex items-center gap-3">
                <Link to="/privacy-policy" className="inline-flex min-h-11 items-center transition-colors hover:text-gold">
                  {t('footer.bottom.privacy')}
                </Link>
                <span className="text-paper/30">•</span>
                <Link to="/term-condition" className="inline-flex min-h-11 items-center transition-colors hover:text-gold">
                  {t('footer.bottom.terms')}
                </Link>
                <span className="text-paper/30">•</span>
                <Link to="/faq" className="inline-flex min-h-11 items-center transition-colors hover:text-gold">
                  {t('footer.bottom.faq')}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
