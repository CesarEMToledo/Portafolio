import { useEffect, useState } from 'react'
import type { ComponentType, SVGProps } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  HiBars3,
  HiXMark,
  HiOutlineHome,
  HiOutlineUser,
  HiOutlineIdentification,
  HiOutlineBriefcase,
  HiOutlineWrenchScrewdriver,
  HiOutlineRocketLaunch,
  HiOutlineChatBubbleLeftRight,
  HiOutlineSquares2X2,
  HiOutlineDocumentCheck,
  HiOutlineNewspaper,
  HiOutlineEnvelope,
} from 'react-icons/hi2'
import { AnimatePresence, motion } from 'framer-motion'
import Container from '../ui/Container'
import ThemeToggle from '../ui/ThemeToggle'
import Logo from '../ui/Logo'
import { navLinks } from '../../data/navigation'

/**
 * One icon per nav link, keyed by section id, so the mobile/tablet
 * menu (below) reads at a glance instead of as a wall of plain text.
 * Reuses the exact same icon each section already shows next to its
 * own heading (`SectionHeading icon={...}` in each `sections/*.tsx`)
 * so the menu and the page agree visually. Falls back to a generic
 * icon for any id added later that isn't listed here.
 */
const navIcons: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  inicio: HiOutlineHome,
  perfil: HiOutlineIdentification,
  'sobre-mi': HiOutlineUser,
  experiencia: HiOutlineBriefcase,
  herramientas: HiOutlineWrenchScrewdriver,
  proyectos: HiOutlineRocketLaunch,
  testimonios: HiOutlineChatBubbleLeftRight,
  servicios: HiOutlineSquares2X2,
  certificados: HiOutlineDocumentCheck,
  blog: HiOutlineNewspaper,
  contacto: HiOutlineEnvelope,
}

interface NavbarProps {
  theme: 'dark' | 'light'
  onToggleTheme: () => void
}

/**
 * Sticky top navigation. Renders `navLinks` from `src/data/navigation.ts`
 * so reordering/adding sections only requires editing that file.
 *
 * Nav links point at section ids on the homepage. From any other
 * route (e.g. `/proyectos/:id`) clicking a link navigates back to
 * `/` with a `#hash`; `Home` picks up that hash on mount and scrolls
 * to it (see `src/pages/Home.tsx`).
 */
export default function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState(navLinks[0]?.href)
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'

  // Add a subtle background/shadow once the user scrolls past the hero.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the nav link matching the section currently in view
  // (only meaningful on the homepage, where all section ids exist).
  useEffect(() => {
    if (!isHome) return

    const sections = navLinks
      .map((link) => document.getElementById(link.href))
      .filter((el): el is HTMLElement => el !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible) setActiveSection(visible.target.id)
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [isHome])

  // Lock background scroll while the mobile/tablet menu overlay is open,
  // so it reads as a proper full-screen panel rather than content the
  // page can still scroll around underneath.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const goToSection = (href: string) => {
    setOpen(false)
    if (isHome) {
      document.getElementById(href)?.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate(`/#${href}`)
    }
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-colors ${
        scrolled ? 'bg-surface/90 backdrop-blur-md border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <Container className="flex h-20 lg:h-24 items-center justify-between">
        {/* A real `<Link to="/">` (not a plain button) so the logo
            stays a proper link — middle-click/open-in-new-tab, no-JS
            fallback, screen readers announcing it as navigation. But
            its actual click is handled the same way as the "Inicio"
            nav button (`goToSection`, below), not React Router's
            default same-page nav: clicking a `Link` to the path
            you're already on is a no-op in React Router (the pathname
            doesn't change, so nothing re-triggers `ScrollToTop`), so
            without this the logo simply did nothing while already on
            the homepage. Going through `goToSection('inicio')`
            instead scrolls there — respecting the same
            `scroll-margin-top` fix as every other nav link, so it
            always lands at the true top with the hero image fully in
            view, not partway down behind the header. */}
        <Link to="/" onClick={(event) => { event.preventDefault(); goToSection('inicio') }} aria-label="Ir al inicio">
          <Logo size="lg" />
        </Link>

        <nav className="hidden xl:flex items-center gap-0.5 2xl:gap-1.5" aria-label="Navegación principal">
          {navLinks.map((link) => {
            const active = isHome && activeSection === link.href
            return (
              <button
                key={link.href}
                type="button"
                onClick={() => goToSection(link.href)}
                className={`relative shrink-0 whitespace-nowrap rounded-md px-2.5 2xl:px-3 py-2 text-base 2xl:text-lg font-medium transition-colors ${
                  active ? 'text-brand-300' : 'text-slate-300 hover:text-white'
                }`}
              >
                {link.label}
                {active ? (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute left-2.5 right-2.5 2xl:left-3 2xl:right-3 -bottom-0.5 h-0.5 rounded-full bg-brand-gradient"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                ) : null}
              </button>
            )
          })}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            className="xl:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/10 text-slate-200"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <HiXMark className="h-6 w-6" /> : <HiBars3 className="h-6 w-6" />}
          </button>
        </div>
      </Container>

      {/* Mobile/tablet menu: a fixed full-screen overlay (not content
          that pushes the page down) so it reads as a proper app-style
          menu — a dimmed, blurred backdrop over whatever was on screen,
          with a scrollable panel of larger, icon-led rows on top. Both
          layers sit below the header itself (`top-20 lg:top-24`,
          matching the header's own height at each breakpoint) instead
          of `inset-0`, so the logo/theme-toggle/close button up in the
          header stay visible and clickable the whole time. */}
      <AnimatePresence>
        {open ? (
          <>
            <motion.div
              key="mobile-nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="xl:hidden fixed inset-x-0 top-20 lg:top-24 bottom-0 z-40 bg-black/60 backdrop-blur-sm"
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <motion.nav
              key="mobile-nav-panel"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] as const }}
              className="xl:hidden fixed inset-x-0 top-20 lg:top-24 z-40 max-h-[calc(100dvh-5rem)] lg:max-h-[calc(100dvh-6rem)] overflow-y-auto border-t border-white/5 bg-surface/95 shadow-2xl shadow-black/40 backdrop-blur-md"
              aria-label="Navegación móvil"
            >
              <Container className="flex flex-col gap-1 py-4">
                {navLinks.map((link, index) => {
                  const Icon = navIcons[link.href] ?? HiOutlineSquares2X2
                  const active = isHome && activeSection === link.href
                  return (
                    <motion.button
                      key={link.href}
                      type="button"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.025 * index, duration: 0.22, ease: [0.22, 1, 0.36, 1] as const }}
                      onClick={() => goToSection(link.href)}
                      className={`group flex items-center gap-3.5 rounded-xl px-3.5 py-3 text-left text-base font-medium transition-colors sm:text-lg ${
                        active ? 'bg-brand-500/15 text-brand-300' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      <span
                        className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border transition-colors ${
                          active
                            ? 'border-brand-400/40 bg-brand-500/20 text-brand-300'
                            : 'border-white/10 bg-white/5 text-slate-400 group-hover:text-brand-300 group-hover:border-brand-400/30'
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden />
                      </span>
                      {link.label}
                      {active ? (
                        <span className="ml-auto h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-400" aria-hidden />
                      ) : null}
                    </motion.button>
                  )
                })}
              </Container>
            </motion.nav>
          </>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
