import { useMemo, useState } from 'react'
import { HiOutlineRocketLaunch } from 'react-icons/hi2'
import Container from '../components/ui/Container'
import SectionHeading from '../components/ui/SectionHeading'
import Tabs from '../components/ui/Tabs'
import ProjectCard from '../components/ui/ProjectCard'
import Reveal from '../components/ui/Reveal'
import { projects } from '../data/projects'
import { projectCategories, isProjectCategoryEnabled } from '../data/projectCategories'

/**
 * "Ver todos los proyectos" page (`/proyectos`). Lists every entry in
 * `src/data/projects.ts` whose category is switched on in
 * `src/data/projectCategories.ts` — disable a category there (e.g. no
 * active project in it right now) and both its tab and every project
 * tagged with it disappear from here, automatically.
 *
 * The category tabs come from `projectCategories`, not from scanning
 * `projects` — so the list of possible categories doesn't depend on
 * what currently has a project, only on `enabled`. A tab still only
 * shows if it *also* has at least one visible project, though, so an
 * enabled-but-empty category doesn't show a dead tab with nothing in it.
 */
export default function ProjectsPage() {
  const visibleProjects = useMemo(
    () => projects.filter((p) => isProjectCategoryEnabled(p.categoryId)),
    [],
  )

  const categories = useMemo(() => {
    const tabs = projectCategories
      .filter((c) => c.enabled && visibleProjects.some((p) => p.categoryId === c.id))
      .map((c) => ({ id: c.id, label: c.label }))
    return [{ id: 'todos', label: 'Todos' }, ...tabs]
  }, [visibleProjects])

  const [activeCategory, setActiveCategory] = useState('todos')

  const visible = useMemo(
    () => (activeCategory === 'todos' ? visibleProjects : visibleProjects.filter((p) => p.categoryId === activeCategory)),
    [activeCategory, visibleProjects],
  )

  return (
    <section className="py-16 lg:py-20 xl:py-24">
      <Container>
        <Reveal>
          <SectionHeading icon={HiOutlineRocketLaunch} eyebrow="Proyectos" title="Todos los proyectos" />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mb-8 lg:mb-10">
            <Tabs tabs={categories} activeId={activeCategory} onChange={setActiveCategory} />
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {visible.map((project, i) => (
            <Reveal key={project.id} index={i}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        {visible.length === 0 ? (
          <p className="text-sm lg:text-base text-slate-500">No hay proyectos en esta categoría todavía.</p>
        ) : null}
      </Container>
    </section>
  )
}
