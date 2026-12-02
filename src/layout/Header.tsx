import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X, Globe, Check, ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

import appLogo from "/favicon.ico";

import { useTranslation } from 'react-i18next';

const LANGUAGES = [
  { code: "id", label: "Bahasa Indonesia", short: "ID" },
  { code: "en", label: "English", short: "EN" },
] as const;

type LanguageCode = (typeof LANGUAGES)[number]["code"];

const LanguageSwitcher = () => {
  const { i18n, t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<Array<HTMLLIElement | null>>([]);
  const reduceMotion = useReducedMotion();

  const current = LANGUAGES.find((l) => l.code === i18n.language) ?? LANGUAGES[0];
  const currentIdx = Math.max(0, LANGUAGES.findIndex((l) => l.code === i18n.language));

  const selectLanguage = (code: LanguageCode) => {
    if (code !== i18n.language) {
      void i18n.changeLanguage(code);
    }
    setOpen(false);
    triggerRef.current?.focus();
  };

  const openMenu = (index: number = currentIdx) => {
    setActiveIndex(index);
    setOpen(true);
  };

  // Saat dibuka, pindahkan fokus ke opsi bahasa aktif.
  useEffect(() => {
    if (!open) return;
    optionRefs.current[activeIndex]?.focus();
    // Fokus hanya perlu diatur saat menu dibuka, bukan saat activeIndex berubah.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Tutup saat klik di luar.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  const focusOption = (index: number) => {
    const next = (index + LANGUAGES.length) % LANGUAGES.length;
    setActiveIndex(next);
    optionRefs.current[next]?.focus();
  };

  const handleListKeyDown = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        focusOption(activeIndex + 1);
        break;
      case "ArrowUp":
        e.preventDefault();
        focusOption(activeIndex - 1);
        break;
      case "Home":
        e.preventDefault();
        focusOption(0);
        break;
      case "End":
        e.preventDefault();
        focusOption(LANGUAGES.length - 1);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        selectLanguage(LANGUAGES[activeIndex].code);
        break;
      case "Escape":
        e.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
        break;
      case "Tab":
        setOpen(false);
        break;
      default:
        break;
    }
  };

  const handleTriggerKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      openMenu();
    }
  };

  const menuAnim = reduceMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, y: -6, scale: 0.98 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: -6, scale: 0.98 },
      };

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={handleTriggerKeyDown}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t("language")}: ${current.label}`}
        className="group inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line bg-paper px-3 text-sm font-medium text-ink transition-colors hover:border-gold hover:bg-cream focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-deep/60"
      >
        <Globe className="h-4 w-4 text-gold-deep" aria-hidden="true" />
        <span className="uppercase tracking-wide">{current.short}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-gold-deep transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-label={t("language")}
            tabIndex={-1}
            onKeyDown={handleListKeyDown}
            {...menuAnim}
            transition={{ duration: reduceMotion ? 0 : 0.15, ease: "easeOut" }}
            className="absolute right-0 top-full z-[60] mt-2 min-w-[13rem] origin-top-right overflow-hidden rounded-card border border-line bg-paper p-1.5"
          >
            {LANGUAGES.map((lang, i) => {
              const selected = lang.code === i18n.language;
              return (
                <li
                  key={lang.code}
                  ref={(el) => {
                    optionRefs.current[i] = el;
                  }}
                  role="option"
                  aria-selected={selected}
                  tabIndex={-1}
                  onClick={() => selectLanguage(lang.code)}
                  onMouseEnter={() => setActiveIndex(i)}
                  className={`flex cursor-pointer select-none items-center gap-2 rounded-card px-3 py-2 outline-none transition-colors focus:bg-cream ${
                    selected ? "bg-cream" : "hover:bg-cream"
                  }`}
                >
                  <span className="flex-1 whitespace-nowrap text-left text-sm font-medium text-ink">
                    {lang.label}
                  </span>
                  <span className="text-[10px] font-medium uppercase tracking-wider text-gold-deep">
                    {lang.short}
                  </span>
                  <Check
                    className={`h-4 w-4 text-gold-deep transition-opacity ${
                      selected ? "opacity-100" : "opacity-0"
                    }`}
                    aria-hidden="true"
                  />
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

const BrandLogo = () => (
  <Link to='/' className='inline-flex min-h-11 items-center gap-3 group'>
    <div className="size-10 transition-transform duration-300 group-hover:scale-105">
      <img src={appLogo} alt="AuthenticGuards Logo" className='size-full object-contain' />
    </div>
    <div className="flex flex-col">
      <span className='text-lg font-medium text-ink leading-tight tracking-tight group-hover:text-gold-deep transition-colors duration-300'>
        AuthenticGuards
      </span>
      <p className='text-xs font-medium text-gold-deep leading-tight'>
        Technology
      </p>
    </div>
  </Link>
);

interface NavLinkProps {
  label: string,
  href: string
}

const navLinkClass =
  'u-underline inline-flex min-h-11 items-center px-4 text-sm font-medium text-muted transition-colors hover:text-ink'

const mobileNavLinkClass =
  'inline-flex min-h-12 items-center border-b border-line px-1 text-lg font-medium text-ink transition-colors hover:text-gold-deep'

export default function HeaderMain() {
  const { t } = useTranslation('common')
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const location = useLocation()
  const [prevPathname, setPrevPathname] = useState(location.pathname)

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
    { label: t('nav.contact'), href: '/contact' }
  ];

  function toggleMobileNav(show: boolean) {
    setIsMobileOpen(show);
  }

  // Smooth scroll untuk anchor links; hormati prefers-reduced-motion.
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        const headerOffset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        window.scrollTo({
          top: offsetPosition,
          behavior: reduceMotion ? 'auto' : 'smooth'
        });
      }
      toggleMobileNav(false);
    }
  }

  // Sync page scroll lock with menu state; restore on close/unmount.
  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileOpen])

  useEffect(() => {
    const handleResize = () => {
      toggleMobileNav(false);
    }

    window.addEventListener('resize', handleResize)

    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <header className='sticky top-0 z-50 border-b border-line bg-paper'>
      <div className="wrap flex min-h-16 items-center justify-between gap-4 py-2">
        <BrandLogo />

        <div className="flex items-center gap-1">
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              link.href.startsWith('#') ? (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={navLinkClass}
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.href}
                  to={link.href}
                  className={navLinkClass}
                >
                  {link.label}
                </Link>
              )
            ))}
          </nav>

          <LanguageSwitcher />

          {/* Mobile Fullscreen Menu */}
          <div id="mobile-menu" className={`fixed inset-0 z-50 flex h-screen w-screen flex-col bg-paper transition-all duration-300 ease-in-out lg:hidden ${isMobileOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}>
            <div className="flex min-h-16 items-center justify-between border-b border-line px-4 md:px-8">
              <BrandLogo />
              <button
                onClick={() => toggleMobileNav(false)}
                className='inline-flex min-h-11 min-w-11 items-center justify-center rounded-card text-muted transition-colors hover:bg-cream hover:text-ink cursor-pointer'
                aria-label={t('menu.close')}
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav className='flex flex-1 flex-col overflow-auto px-4 py-8 md:px-8'>
              {navLinks.map((link) => (
                link.href.startsWith('#') ? (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={mobileNavLinkClass}
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    key={link.href}
                    to={link.href}
                    onClick={() => toggleMobileNav(false)}
                    className={mobileNavLinkClass}
                  >
                    {link.label}
                  </Link>
                )
              ))}
            </nav>

            <div className="space-y-1 border-t border-line bg-cream px-4 py-6 text-center text-xs font-medium tracking-wide text-muted md:px-8">
              <p>{t('menu.rightsReserved')}</p>
              <p>{t('menu.copyright', { year: new Date().getFullYear() })}</p>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => toggleMobileNav(true)}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-card text-ink transition-colors hover:bg-cream lg:hidden"
            aria-label={t('menu.open')}
            aria-expanded={isMobileOpen}
            aria-controls="mobile-menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  )
}
