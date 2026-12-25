import { useEffect } from 'react'
import type { ComponentType } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../components/sections/Hero'
import QuickProfile from '../components/sections/QuickProfile'
import AboutMe from '../components/sections/AboutMe'
import Experience from '../components/sections/Experience'
import Tools from '../components/sections/Tools'
import Projects from '../components/sections/Projects'
import Testimonials from '../components/sections/Testimonials'
import Services from '../components/sections/Services'
import Certificates from '../components/sections/Certificates'
import Blog from '../components/sections/Blog'
import { sectionsConfig } from '../data/siteConfig'

/** Which component renders each section id of `sectionsConfig`. */
const sectionComponents: Record<string, ComponentType> = {
  perfil: QuickProfile,
  experiencia: Experience,
  proyectos: Projects,
  certificados: Certificates,
  'sobre-mi': AboutMe,
  servicios: Services,
  testimonios: Testimonials,
  herramientas: Tools,
  blog: Blog,
}

/**
 * Homepage: the Hero (always first) followed by every enabled section,
 * in the order of `sectionsConfig` (`src/data/siteConfig.ts`). To
 * reorder, hide or show a section, edit only that list — the navbar
 * follows it too. "Contacto" lives in the site-wide Footer.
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
      {sectionsConfig
        .filter((section) => section.enabled)
        .map(({ id }) => {
          const Section = sectionComponents[id]
          return Section ? <Section key={id} /> : null
        })}
    </>
  )
}
