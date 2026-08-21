import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../components/sections/Hero'
import AboutMe from '../components/sections/AboutMe'
import Experience from '../components/sections/Experience'
import Tools from '../components/sections/Tools'
import Projects from '../components/sections/Projects'
import Testimonials from '../components/sections/Testimonials'
import Services from '../components/sections/Services'
import Certificates from '../components/sections/Certificates'
import Blog from '../components/sections/Blog'
import { isSectionEnabled } from '../data/siteConfig'

/**
 * Homepage: every section in the reorganized, "professional" order.
 *
 *   1. Hero          — who I am, at a glance (always shown)
 *   2. Sobre mí       — personal bio, quick facts, what distinguishes
 *                        me, and intereses/hobbies, all as one section
 *                        (AboutMe — see that component for why the old
 *                        separate "Un vistazo rápido" and "Intereses y
 *                        Hobbies" sections were folded in here)
 *   3. Experiencia    — career history, education, tech stack & skill
 *                        levels, all as one section (Experience — see
 *                        that component for why the old separate
 *                        "Habilidades" section was folded in here)
 *   4. Herramientas   — tools used day to day to solve problems
 *   5. Proyectos      — real work built with those skills/tools
 *   6. Testimonios    — client reviews, right after the work they're about
 *   7. Servicios      — what I can do for you
 *   8. Certificados   — further credentials
 *   9. Blog           — articles/posts
 *
 * The final "Contacto" block lives in the site-wide Footer (see
 * `src/components/layout/Layout.tsx`), so it appears on every route.
 *
 * Every section below except Hero is optional: it only renders when
 * `isSectionEnabled('<id>')` is true, which reads straight from
 * `sectionsConfig` in `src/data/siteConfig.ts`. Flip a section's
 * `enabled` to `false` there to pull it from both this page AND the
 * navbar at once — no changes needed here or in `navigation.ts`.
 *
 * To reorder sections again, reorder both the components below and
 * the matching entries in `sectionsConfig`.
 */
export default function Home() {
  const location = useLocation()

  // Support deep links like "/#proyectos" coming from other pages
  // (the Navbar sends users here with a hash when they click a nav
  // link from a non-homepage route).
  useEffect(() => {
    if (!location.hash) return
    const id = location.hash.replace('#', '')
    const el = document.getElementById(id)
    if (el) {
      // Wait a tick for the page to finish laying out before scrolling.
      requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth' }))
    }
  }, [location.hash])

  return (
    <>
      <Hero />
      {isSectionEnabled('sobre-mi') && <AboutMe />}
      {isSectionEnabled('experiencia') && <Experience />}
      {isSectionEnabled('herramientas') && <Tools />}
      {isSectionEnabled('proyectos') && <Projects />}
      {isSectionEnabled('testimonios') && <Testimonials />}
      {isSectionEnabled('servicios') && <Services />}
      {isSectionEnabled('certificados') && <Certificates />}
      {isSectionEnabled('blog') && <Blog />}
    </>
  )
}
