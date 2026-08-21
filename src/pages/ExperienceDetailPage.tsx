import { Link, useParams } from 'react-router-dom'
import {
  HiArrowLeft,
  HiOutlineTrophy,
  HiOutlineClipboardDocumentList,
  HiOutlineStar,
  HiOutlineLightBulb,
  HiOutlineBriefcase,
  HiOutlineRocketLaunch,
} from 'react-icons/hi2'
import Container from '../components/ui/Container'
import Badge from '../components/ui/Badge'
import Card from '../components/ui/Card'
import Reveal from '../components/ui/Reveal'
import ProjectCard from '../components/ui/ProjectCard'
import NotFoundPage from './NotFoundPage'
import { experience } from '../data/experience'
import { projects } from '../data/projects'
import { isProjectCategoryEnabled } from '../data/projectCategories'

/**
 * Role detail page (`/experiencia/:id`), reached via "Ver más" on the
 * Experience timeline. Renders whichever optional fields the matching
 * `ExperienceItem` has — `summary`, `achievements`, `taskDetails`,
 * `highlights`, `proposals` — each as its own section, only if
 * present. Add those fields to a role in `src/data/experience.ts` to
 * have this page fill in automatically.
 *
 * Layout: same two-column pattern as the project detail page — main
 * content on the left, sticky sidebar (organization/location/period)
 * on the right. Only the flowing text (bullets, summary) gets a
 * `max-w-3xl` cap for readability; the detail-section cards span the
 * full left column. The grid itself is capped at `max-w-7xl` and
 * centered (`mx-auto`) — left full-bleed, an uncapped `1fr` column
 * ballooned on ultrawide monitors and pinned the text to the left
 * edge with a huge dead void before the sidebar.
 *
 * Proyectos relacionados: any project in `src/data/projects.ts` whose
 * `experienceId` matches this role's id shows in a card grid at the
 * bottom of the main column — the other half of the link shown on
 * that project's own detail page (see `ProjectDetailPage.tsx`).
 */
export default function ExperienceDetailPage() {
  const { id } = useParams<{ id: string }>()
  const item = experience.find((e) => e.id === id)

  if (!item) return <NotFoundPage />

  const sections = [
    { key: 'achievements', title: 'Logros', icon: HiOutlineTrophy, items: item.achievements },
    {
      key: 'taskDetails',
      title: 'Detalle de tareas',
      icon: HiOutlineClipboardDocumentList,
      items: item.taskDetails,
    },
    { key: 'highlights', title: 'A destacar', icon: HiOutlineStar, items: item.highlights },
    { key: 'proposals', title: 'Propuestas realizadas', icon: HiOutlineLightBulb, items: item.proposals },
  ].filter((section) => section.items && section.items.length > 0)

  // Projects that named this role as their `experienceId` — see
  // `Project.experienceId` in `src/types/index.ts`. Also respects a
  // project category being switched off in
  // `src/data/projectCategories.ts`, same as everywhere else the site
  // lists projects, so a disabled category doesn't leak back in here.
  const linkedProjects = projects.filter(
    (p) => p.experienceId === item.id && isProjectCategoryEnabled(p.categoryId),
  )

  return (
    <section className="py-12 lg:py-16 xl:py-20">
      <Container>
        <Reveal>
          <Link
            to="/#experiencia"
            className="inline-flex items-center gap-1.5 text-sm lg:text-base font-medium text-slate-400 hover:text-brand-300 mb-6 lg:mb-8"
          >
            <HiArrowLeft className="h-4 w-4" aria-hidden /> Volver a experiencia
          </Link>
        </Reveal>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_320px] xl:grid-cols-[1fr_360px] gap-8 lg:gap-10 xl:gap-12 items-start">
          <Reveal delay={0.1}>
            <p className="text-xs lg:text-sm font-semibold uppercase tracking-wide text-brand-300">
              {item.period}
            </p>
            <h1 className="mt-1 font-display text-3xl lg:text-4xl xl:text-5xl font-bold text-white">
              {item.role}
            </h1>
            <div className="mt-2 flex flex-wrap items-center gap-2 lg:hidden">
              <Badge tone="brand">{item.organization}</Badge>
              {item.location ? <Badge>{item.location}</Badge> : null}
              {item.current ? <Badge>Puesto actual</Badge> : null}
            </div>

            <ul className="mt-6 max-w-3xl space-y-1.5 lg:space-y-2">
              {item.bullets.map((bullet) => (
                <li key={bullet} className="text-sm lg:text-lg text-slate-300 flex gap-2">
                  <span className="text-brand-400" aria-hidden>
                    •
                  </span>
                  {bullet}
                </li>
              ))}
            </ul>

            {item.summary ? (
              <p className="mt-6 max-w-3xl text-slate-300 lg:text-lg xl:text-xl leading-relaxed text-left">
                {item.summary}
              </p>
            ) : null}

            {sections.length > 0 ? (
              <div className="mt-8 lg:mt-10 space-y-6 lg:space-y-7">
                {sections.map((section) => (
                  <Card key={section.key}>
                    <div className="flex items-center gap-2 mb-3">
                      <section.icon className="h-5 w-5 lg:h-6 lg:w-6 text-brand-300" aria-hidden />
                      <h2 className="font-display text-base lg:text-lg font-semibold text-white">
                        {section.title}
                      </h2>
                    </div>
                    <ul className="space-y-2">
                      {section.items!.map((entry) => (
                        <li key={entry} className="flex gap-2 text-sm lg:text-base text-slate-300">
                          <span className="text-brand-400" aria-hidden>
                            •
                          </span>
                          {entry}
                        </li>
                      ))}
                    </ul>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="mt-8 text-center border-dashed">
                <p className="text-sm text-slate-500">
                  Aún no hay más detalles para este puesto. Agrega{' '}
                  <code className="text-brand-300">achievements</code>,{' '}
                  <code className="text-brand-300">taskDetails</code>,{' '}
                  <code className="text-brand-300">highlights</code> y/o{' '}
                  <code className="text-brand-300">proposals</code> a este puesto en{' '}
                  <code className="text-brand-300">src/data/experience.ts</code>.
                </p>
              </Card>
            )}

            {linkedProjects.length > 0 ? (
              <div className="mt-8 lg:mt-10">
                <div className="flex items-center gap-2 mb-4">
                  <HiOutlineRocketLaunch className="h-5 w-5 lg:h-6 lg:w-6 text-brand-300" aria-hidden />
                  <h2 className="font-display text-base lg:text-lg font-semibold text-white">
                    Proyectos relacionados
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6">
                  {linkedProjects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                  ))}
                </div>
              </div>
            ) : null}
          </Reveal>

          {/* Sidebar: quick facts, sticky. Hidden on mobile/tablet, where
              this shows inline above (as badges) instead. */}
          <Reveal delay={0.2} className="hidden lg:block lg:sticky lg:top-28">
            <Card>
              <div className="flex items-center gap-2 mb-4">
                <HiOutlineBriefcase className="h-5 w-5 text-brand-300" aria-hidden />
                <h2 className="font-display text-lg font-semibold text-white">Puesto</h2>
              </div>
              <div className="flex flex-col gap-2 text-sm">
                <p className="text-slate-500">Organización</p>
                <Badge tone="brand">{item.organization}</Badge>
              </div>
              {item.location ? (
                <div className="mt-4 flex flex-col gap-2 text-sm">
                  <p className="text-slate-500">Ubicación</p>
                  <Badge>{item.location}</Badge>
                </div>
              ) : null}
              {item.current ? (
                <div className="mt-4 flex flex-col gap-2 text-sm">
                  <p className="text-slate-500">Estado</p>
                  <Badge>Puesto actual</Badge>
                </div>
              ) : null}
            </Card>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
