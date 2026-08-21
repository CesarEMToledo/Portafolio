/**
 * Navbar links, in display order. The `href` must match the `id` prop
 * of the corresponding <section> in the page for smooth-scroll to work.
 *
 * "Inicio" and "Contacto" are fixed bookends (Hero and Footer are
 * always shown). Everything in between is derived automatically from
 * `sectionsConfig` in `src/data/siteConfig.ts` — only sections with
 * `enabled: true` get a link here, so turning a section on/off there
 * adds/removes it from the navbar too, with no changes needed in this
 * file or in `Navbar.tsx`.
 */
import type { NavLink } from '../types'
import { sectionsConfig } from './siteConfig'

export const navLinks: NavLink[] = [
  { label: 'Inicio', href: 'inicio' },
  ...sectionsConfig.filter((section) => section.enabled).map((section) => ({ label: section.label, href: section.id })),
  { label: 'Contacto', href: 'contacto' },
]
