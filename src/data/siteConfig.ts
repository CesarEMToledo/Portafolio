/**
 * Master on/off switch for the homepage's optional sections.
 *
 * Set a section's `enabled` to `false` to pull it out of the site
 * completely — both the section itself (`Home.tsx`) and its entry in
 * the navbar (`navigation.ts`) disappear together, automatically.
 * Flip it back to `true` to bring it back. No other file needs to
 * change.
 *
 * `id` must match two things: the section's `<section id="...">` (for
 * anchor scrolling / deep links like `/#proyectos`) and its key here.
 * "Inicio" (the Hero) and "Contacto" (the Footer) aren't listed since
 * they're permanent — every other section on the homepage is.
 *
 * Order here is also the page order — `Home.tsx` and `navigation.ts`
 * both render in this sequence, so reordering a site section is a
 * one-file change too.
 */
export interface SectionToggle {
  id: string
  label: string
  enabled: boolean
}

export const sectionsConfig: SectionToggle[] = [
  // Orden pensado para reclutadores: primero lo que buscan en los
  // primeros segundos (perfil, experiencia, proyectos, certificados) y
  // después lo personal y lo complementario.
  { id: 'perfil', label: 'Perfil', enabled: true },
  // "Experiencia" now also covers education and skills/tech (folded in
  // to avoid a separate "Habilidades" nav entry) — see the doc comment
  // at the top of `Experience.tsx` for why they're one component/id.
  { id: 'experiencia', label: 'Experiencia', enabled: true },
  { id: 'proyectos', label: 'Proyectos', enabled: true },
  { id: 'certificados', label: 'Certificados', enabled: true },
  { id: 'sobre-mi', label: 'Sobre mí', enabled: true },
  { id: 'servicios', label: 'Servicios', enabled: true },
  { id: 'testimonios', label: 'Testimonios', enabled: false },
  { id: 'herramientas', label: 'Herramientas', enabled: true },
  { id: 'blog', label: 'Blog', enabled: true },
]

/** Whether the section with this id is currently switched on. Unknown ids default to visible. */
export function isSectionEnabled(id: string): boolean {
  const section = sectionsConfig.find((s) => s.id === id)
  return section ? section.enabled : true
}

/**
 * On/off switches for individual UI features that aren't tied to one
 * section — same idea as `sectionsConfig` above, but for a single
 * piece of behavior instead of a whole block of the page.
 *
 * `liveSiteButton` controls the "Ver sitio en vivo" button that shows
 * up in two places for any project with a `liveUrl` set (see
 * `src/types/index.ts`): its card (`ProjectCard.tsx`, homepage teaser
 * and `/proyectos`) and its detail page (`ProjectDetailPage.tsx`).
 * Flip it to `false` to hide that button everywhere at once — without
 * touching `liveUrl` on any project — for example if several demos
 * are down for maintenance at the same time and you'd rather hide the
 * button site-wide than remove `liveUrl` from every affected project
 * one by one.
 *
 * `discourageInspect` turns on a purely cosmetic deterrent (blocks
 * right-click and the common DevTools keyboard shortcuts) — see
 * `src/hooks/useInspectDeterrent.ts` for exactly what it does and,
 * importantly, what it doesn't (read that file before assuming this
 * protects anything).
 *
 * `languagesSection` shows or hides the "Idiomas" card inside
 * "Experiencia, Educación y Habilidades" (`Experience.tsx`), in the
 * education column right below "Educación" — it lists spoken
 * languages and levels from `src/data/languages.ts`. This is a
 * `featureFlags` entry
 * rather than a `sectionsConfig` one because it's a small block
 * *inside* that section, not a whole section of its own — flipping it
 * off only removes that block, leaving the rest of the section
 * untouched.
 */
export const featureFlags = {
  liveSiteButton: true,
  discourageInspect: true,
  languagesSection: true,
}
