/**
 * Master list of project categories — builds the filter tabs on
 * `/proyectos` (see `ProjectsPage.tsx`) and the category badge shown
 * on every project card. Same "id + label" pattern as
 * `certificateCategories`/`toolCategories`, plus an `enabled` switch
 * (see `ProjectCategory` in `src/types/index.ts`).
 *
 * To add a new kind of project, push another object here and use its
 * `id` as a project's `categoryId` in `src/data/projects.ts` — the tab
 * appears on its own, no other file needs to change.
 *
 * To temporarily pull a category out of the site (e.g. you haven't
 * had a "Domótica" project in months but expect to again eventually),
 * flip its `enabled` to `false` — every project tagged with it
 * disappears from the homepage teaser, the full `/proyectos` listing
 * and its own tab, all at once. Flip it back to `true` whenever you
 * add a new project in that category. This is independent of whether
 * the category currently has zero projects — a category with no
 * projects simply won't show a tab either way (see
 * `ProjectsPage.tsx`), `enabled` is for cases where you want that
 * control explicitly instead of relying on the project list being
 * empty.
 */
import type { ProjectCategory } from '../types'

export const projectCategories: ProjectCategory[] = [
  { id: 'desarrollo-web', label: 'Desarrollo Web', enabled: true },
  { id: 'desarrollo-movil', label: 'Desarrollo Móvil', enabled: true },
  { id: 'soporte-mantenimiento', label: 'Soporte y Mantenimiento', enabled: true },
  { id: 'domotica', label: 'Redes y Domótica', enabled: true },
  { id: 'ciencia-datos', label: 'Ciencia de Datos', enabled: true },
  { id: 'analisis-datos', label: 'Análisis de Datos', enabled: true },
  { id: 'gestion-proyectos', label: 'Gestión de Proyectos', enabled: true },
  { id: 'otro', label: 'Otro', enabled: true },
]

/** Whether the category with this id is currently switched on. Unknown ids default to visible. */
export function isProjectCategoryEnabled(id: string): boolean {
  const category = projectCategories.find((c) => c.id === id)
  return category ? category.enabled : true
}

/** The category's display label, e.g. "Desarrollo Web" for `desarrollo-web`. Falls back to the raw id if unknown. */
export function getProjectCategoryLabel(id: string): string {
  return projectCategories.find((c) => c.id === id)?.label ?? id
}
