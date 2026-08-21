import { HiOutlineRocketLaunch, HiArrowUpRight, HiArrowRight } from 'react-icons/hi2'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import ProjectCard from '../ui/ProjectCard'
import NeonLinkButton from '../ui/NeonLinkButton'
import Reveal from '../ui/Reveal'
import { projects } from '../../data/projects'
import { isProjectCategoryEnabled } from '../../data/projectCategories'

/** How many projects to show on the homepage teaser before pointing to "Ver todos los proyectos". */
const PREVIEW_COUNT = 4

/**
 * "Proyectos Destacados" teaser grid on the homepage — shows only
 * projects with `featured: true` (falls back to all projects if none
 * are flagged), capped at `PREVIEW_COUNT` so the section stays a
 * fixed size no matter how many projects `src/data/projects.ts` grows
 * to, plus a "Ver todos los proyectos" link to `/proyectos` (styled as
 * a flickering-neon-border `NeonLinkButton` so it stands out as the
 * section's main way onward) where the rest live. Each card links to
 * its own detail page at `/proyectos/:id`.
 *
 * Projects whose category is disabled in
 * `src/data/projectCategories.ts` are filtered out here too, same as
 * on the full `/proyectos` listing — disabling a category pulls it
 * out of the site everywhere at once, not just its own tab.
 */
export default function Projects() {
  const enabledProjects = projects.filter((p) => isProjectCategoryEnabled(p.categoryId))
  const featured = enabledProjects.filter((p) => p.featured)
  const visible = (featured.length > 0 ? featured : enabledProjects).slice(0, PREVIEW_COUNT)

  return (
    <section id="proyectos" className="py-16 lg:py-20 xl:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            icon={HiOutlineRocketLaunch}
            eyebrow="Proyectos Destacados"
            action={
              <NeonLinkButton to="/proyectos" className="hidden sm:inline-flex text-sm lg:text-base">
                Ver todos los proyectos <HiArrowUpRight className="h-3.5 w-3.5 lg:h-4 lg:w-4" aria-hidden />
              </NeonLinkButton>
            }
          />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {visible.map((project, i) => (
            <Reveal key={project.id} index={i}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        <div className="mt-8 lg:mt-10 flex sm:hidden justify-center">
          <NeonLinkButton to="/proyectos" className="text-sm">
            Ver todos los proyectos <HiArrowRight className="h-4 w-4" aria-hidden />
          </NeonLinkButton>
        </div>
      </Container>
    </section>
  )
}
