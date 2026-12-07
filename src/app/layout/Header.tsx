import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { Check, ChevronDown, Globe, Menu, X } from 'lucide-react'
import appLogo from '/favicon.ico'
import { useTranslation } from 'react-i18next'

const LANGUAGE_LABELS: Record<string, string> = {
  id: 'Bahasa Indonesia',
  en: 'English',
}

function languageName(code: string, locale: string): string {
  try {
    return new Intl.DisplayNames([locale], { type: 'language' }).of(code) ?? LANGUAGE_LABELS[code] ?? code.toUpperCase()
  } catch {
    return LANGUAGE_LABELS[code] ?? code.toUpperCase()
  }
}

/**
 * Locale dropdown. The list comes from `i18n.options.supportedLngs`, so a new
 * locale needs a locale file and a config entry, not a UI change.
 */
const LanguageSwitcher = () => {
  const { i18n, t } = useTranslation()
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const optionRefs = useRef<Array<HTMLLIElement | null>>([])

  const supportedLngs = i18n.options.supportedLngs
  const supported = (supportedLngs && supportedLngs.length > 0 ? [...supportedLngs] : ['id', 'en'])
    .filter((code) => !['cimode', 'dev', 'cjs', 'fallback'].includes(code))
  const current = i18n.language.split('-')[0]
  const currentIndex = Math.max(0, supported.indexOf(current))

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  const openMenu = (index = currentIndex) => {
    setActiveIndex(index)
    setOpen(true)
    window.requestAnimationFrame(() => optionRefs.current[index]?.focus())
  }

  const selectLanguage = (code: string) => {
    if (code !== current) void i18n.changeLanguage(code)
    setOpen(false)
    triggerRef.current?.focus()
  }

  const focusOption = (index: number) => {
    const next = (index + supported.length) % supported.length
    setActiveIndex(next)
    optionRefs.current[next]?.focus()
  }

  const onListKeyDown = (event: React.KeyboardEvent<HTMLUListElement>) => {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault()
        focusOption(activeIndex + 1)
        break
      case 'ArrowUp':
        event.preventDefault()
        focusOption(activeIndex - 1)
        break
      case 'Home':
        event.preventDefault()
        focusOption(0)
        break
      case 'End':
        event.preventDefault()
        focusOption(supported.length - 1)
        break
      case 'Enter':
      case ' ': {
        event.preventDefault()
        const code = supported[activeIndex]
        if (code) selectLanguage(code)
        break
      }
      case 'Escape':
        event.preventDefault()
        setOpen(false)
        triggerRef.current?.focus()
        break
      case 'Tab':
        setOpen(false)
        break
      default:
        break
    }
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault()
            openMenu()
          }
        }}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t('language')}: ${languageName(supported[currentIndex] ?? current, i18n.language)}`}
        className="inline-flex h-11 items-center gap-1.5 border border-line bg-paper px-3 text-sm font-medium text-ink transition-colors hover:border-gold hover:bg-cream"
      >
        <Globe aria-hidden="true" className="h-4 w-4 text-gold-deep" />
        <span className="uppercase tracking-[0.08em]">{current.toUpperCase()}</span>
        <ChevronDown
          aria-hidden="true"
          className={`h-3.5 w-3.5 text-gold-deep transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={t('language')}
          tabIndex={-1}
          onKeyDown={onListKeyDown}
          className="absolute right-0 top-full z-[60] mt-2 min-w-[14rem] border border-line bg-paper p-1.5"
        >
          {supported.map((code, index) => {
            const selected = code === current
            return (
              <li
                key={code}
                ref={(el) => {
                  optionRefs.current[index] = el
                }}
                role="option"
                aria-selected={selected}
                tabIndex={-1}
                onClick={() => selectLanguage(code)}
                onMouseEnter={() => setActiveIndex(index)}
                className={`flex cursor-pointer select-none items-center gap-2 px-3 py-2 text-sm outline-none transition-colors focus:bg-cream ${
                  selected ? 'bg-cream text-ink' : 'text-ink hover:bg-cream'
                }`}
              >
                <span className="flex-1 whitespace-nowrap text-left">{languageName(code, i18n.language)}</span>
                <span className="text-[0.625rem] font-medium uppercase tracking-[0.12em] text-gold-deep">
                  {code.toUpperCase()}
                </span>
                <Check
                  aria-hidden="true"
                  className={`h-4 w-4 text-gold-deep transition-opacity ${selected ? 'opacity-100' : 'opacity-0'}`}
                />
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

const BrandLogo = () => (
  <Link to="/" className="group inline-flex min-h-11 items-center gap-2.5">
    <div className="size-9 transition-transform duration-300 group-hover:scale-105">
      <img src={appLogo} alt="AuthenticGuards Logo" className="size-full object-contain" />
    </div>
    <div className="flex flex-col">
      <span className="text-base font-medium leading-tight tracking-tight text-ink transition-colors duration-300 group-hover:text-gold-deep">
        AuthenticGuards
      </span>
      <p className="text-[0.625rem] font-medium uppercase leading-tight tracking-[0.16em] text-gold-deep">
        Technology
      </p>
    </div>
  </Link>
)

interface NavLinkProps {
  label: string
  href: string
}

const mobileNavLinkClass =
  'inline-flex min-h-12 items-center border-b border-line px-1 text-lg font-medium text-ink transition-colors hover:text-gold-deep'

export default function HeaderMain() {
  const { t } = useTranslation('common')
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const location = useLocation()
  const [prevPathname, setPrevPathname] = useState(location.pathname)
  const menuRef = useRef<HTMLDivElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  // Close mobile menu on route change (adjust state during render; no effect needed).
  if (location.pathname !== prevPathname) {
    setPrevPathname(location.pathname)
    setIsMobileOpen(false)
  }

  const navLinks: NavLinkProps[] = [
    { label: t('nav.home'), href: '/' },
    { label: t('nav.about'), href: '/about' },
    { label: t('nav.services'), href: '/services' },
    { label: t('nav.technology'), href: '/technology' },
    { label: t('nav.partners'), href: '/partners' },
    { label: t('nav.contact'), href: '/contact' },
  ]

  const isActive = (href: string) =>
    href === '/' ? location.pathname === '/' : location.pathname.startsWith(href)

  function toggleMobileNav(show: boolean) {
    setIsMobileOpen(show)
  }

  // Smooth scroll for anchor links; respects prefers-reduced-motion.
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault()
      const element = document.querySelector(href)
      if (element) {
        const headerOffset = 72
        const elementPosition = element.getBoundingClientRect().top
        const offsetPosition = elementPosition + window.scrollY - headerOffset
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

        window.scrollTo({
          top: offsetPosition,
          behavior: reduceMotion ? 'auto' : 'smooth',
        })
      }
      toggleMobileNav(false)
    }
  }

  // Sync page scroll lock with menu state; restore on close/unmount.
  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMobileOpen])

  // Focus the close button on open and close with Escape.
  useEffect(() => {
    if (!isMobileOpen) return
    closeButtonRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isMobileOpen])

  const trapFocus = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Tab') return
    const nodes = event.currentTarget.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
    if (!nodes.length) return
    const first = nodes[0]
    const last = nodes[nodes.length - 1]

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  useEffect(() => {
    const handleResize = () => {
      toggleMobileNav(false)
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper">
      <div className="wrap flex min-h-14 items-center justify-between gap-4 py-1.5">
        <BrandLogo />

        <div className="flex items-center gap-2">
          {/* Desktop navigation */}
          <nav className="hidden items-center gap-0.5 lg:flex">
            {navLinks.map((link) => {
              const active = isActive(link.href)
              const className = `group relative inline-flex min-h-11 items-center px-3 text-sm font-medium transition-colors ${
                active ? 'text-ink' : 'text-muted hover:text-ink'
              }`
              const underline = (
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-3 bottom-2 h-px origin-left bg-gold-deep transition-transform duration-300 ${
                    active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              )

              return link.href.startsWith('#') ? (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  aria-current={active ? 'page' : undefined}
                  className={className}
                >
                  {link.label}
                  {underline}
                </a>
              ) : (
                <Link
                  key={link.href}
                  to={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={className}
                >
                  {link.label}
                  {underline}
                </Link>
              )
            })}
          </nav>

          <span aria-hidden="true" className="hidden h-5 w-px bg-line xl:block" />
          <span className="hidden items-center gap-2 text-[0.625rem] font-medium uppercase tracking-[0.18em] text-muted xl:flex">
            <span className="inline-flex h-5 items-center border border-line px-1.5 tabular-nums text-gold-deep">
              AG
            </span>
            2017
          </span>

          <LanguageSwitcher />

          {/* Mobile fullscreen menu */}
          <div
            id="mobile-menu"
            ref={menuRef}
            onKeyDown={trapFocus}
            className={`fixed inset-0 z-50 flex h-dvh w-full flex-col bg-paper transition-all duration-300 ease-in-out lg:hidden ${
              isMobileOpen ? 'visible opacity-100' : 'invisible opacity-0'
            }`}
          >
            <div className="flex min-h-14 items-center justify-between border-b border-line px-4 py-1.5 md:px-8">
              <BrandLogo />
              <button
                ref={closeButtonRef}
                onClick={() => toggleMobileNav(false)}
                className="inline-flex min-h-11 min-w-11 items-center justify-center text-muted transition-colors hover:bg-cream hover:text-ink"
                aria-label={t('menu.close')}
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <nav className="flex flex-1 flex-col overflow-auto px-4 py-8 md:px-8">
              {navLinks.map((link) => {
                const active = isActive(link.href)
                const className = `${mobileNavLinkClass} ${active ? 'text-gold-deep' : ''}`

                return link.href.startsWith('#') ? (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    aria-current={active ? 'page' : undefined}
                    className={className}
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    key={link.href}
                    to={link.href}
                    onClick={() => toggleMobileNav(false)}
                    aria-current={active ? 'page' : undefined}
                    className={className}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </nav>

            <div className="space-y-1 border-t border-line bg-cream px-4 py-6 text-center text-xs font-medium tracking-wide text-muted md:px-8">
              <p>{t('menu.rightsReserved')}</p>
              <p>{t('menu.copyright', { year: new Date().getFullYear() })}</p>
            </div>
          </div>

          {/* Mobile menu toggle */}
          <button
            ref={menuButtonRef}
            onClick={() => toggleMobileNav(true)}
            className="inline-flex min-h-11 min-w-11 items-center justify-center text-ink transition-colors hover:bg-cream lg:hidden"
            aria-label={t('menu.open')}
            aria-expanded={isMobileOpen}
            aria-controls="mobile-menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>
    </header>
  )
}
