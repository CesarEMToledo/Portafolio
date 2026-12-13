import { Link, useParams } from 'react-router-dom'
import {
  HiArrowLeft,
  HiOutlineCodeBracketSquare,
  HiOutlinePlayCircle,
  HiOutlinePhoto,
  HiOutlineTag,
  HiOutlineChatBubbleLeftRight,
  HiArrowUpRight,
  HiOutlineDocumentText,
  HiOutlineBriefcase,
} from 'react-icons/hi2'
import Container from '../components/ui/Container'
import Badge from '../components/ui/Badge'
import Card from '../components/ui/Card'
import Carousel from '../components/ui/Carousel'
import TestimonialsCarousel from '../components/ui/TestimonialsCarousel'
import Reveal from '../components/ui/Reveal'
import NotFoundPage from './NotFoundPage'
import { projects } from '../data/projects'
import { testimonials } from '../data/testimonials'
import { experience } from '../data/experience'
import { getProjectCategoryLabel } from '../data/projectCategories'
import { featureFlags } from '../data/siteConfig'

/**
 * Project detail page (`/proyectos/:id`). Renders whatever the
 * matching `Project` object in `src/data/projects.ts` has: a longer
 * description (or the richer `content` blocks — paragraphs and inline
 * images, in story order), a highlights list, tags, attached
 * documents, a photo gallery carousel, and — only if present —
 * buttons for the repo, the live demo (`liveUrl`, once a web project
 * is actually online), and an embedded demo video. Add
 * `longDescription`/`content`, `highlights`, `documents`, `repoUrl`,
 * `liveUrl`, `videoUrl` and/or `gallery` to a project to have this
 * page fill in automatically.
 *
 * Layout: a two-column grid on large screens — main content (image,
 * description, highlights, documents, gallery, video, testimonials)
 * on the left, sticky sidebar (category/tags, repo/live-demo buttons,
 * linked experience) on the right. The image, cards and gallery span
 * the full left column while flowing text (description paragraphs)
 * gets its own `max-w-3xl` cap for readability. The grid itself is
 * capped at `max-w-7xl` and centered (`mx-auto`) — leaving it
 * full-bleed on ultrawide monitors let the `1fr` column balloon far
 * past a comfortable width, so the description text (and even the
 * cover image) ended up pinned to the left edge with a huge dead void
 * before the sidebar. Capping the whole grid keeps every screen size
 * looking intentional instead of "everything crammed top-left".
 *
 * Testimonials: any review in `src/data/testimonials.ts` whose
 * `projectId` matches this project shows in a carousel at the bottom.
 *
 * Linked experience: if `experienceId` matches an entry in
 * `src/data/experience.ts`, a "Parte de [rol] en [organización]" link
 * to that role's own detail page shows here — and, the other way
 * around, that role's page lists this project under "Proyectos
 * relacionados" (see `ExperienceDetailPage.tsx`).
 */
export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>()
  const project = projects.find((p) => p.id === id)

  if (!project) return <NotFoundPage />

  // `showLiveUrl` respects `featureFlags.liveSiteButton` (see
  // `src/data/siteConfig.ts`) on top of the project just having a
  // `liveUrl` — same gate `ProjectCard.tsx` uses, so the button
  // appears/disappears together on the card and here.
  const showLiveUrl = featureFlags.liveSiteButton && Boolean(project.liveUrl)
  const hasLinks = Boolean(project.repoUrl) || showLiveUrl
  const projectTestimonials = testimonials.filter((t) => t.projectId === project.id)
  const linkedExperience = project.experienceId
    ? experience.find((e) => e.id === project.experienceId)
    : undefined

  return (
    <section className="py-12 lg:py-16 xl:py-20">
      <Container>
        <Reveal>
          <Link
            to="/proyectos"
            className="inline-flex items-center gap-1.5 text-sm lg:text-base font-medium text-slate-400 hover:text-brand-300 mb-6 lg:mb-8"
          >
            <HiArrowLeft className="h-4 w-4" aria-hidden /> Volver a proyectos
          </Link>
        </Reveal>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_340px] xl:grid-cols-[1fr_380px] gap-8 lg:gap-10 xl:gap-12 items-start">
          <Reveal delay={0.1}>
            {/* `object-contain` (not `object-cover`) so the whole cover
                image shows — a fixed tall box + `object-cover` crops
                badly on wide website screenshots. `aspect-video` keeps
                a consistent frame regardless of the source image's own
                ratio; `bg-surface-200` fills any letterbox gap. */}
            <div className="rounded-2xl overflow-hidden mb-6 bg-surface-200">
              <img
                src={project.image}
                alt={project.title}
                className="w-full aspect-video object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 mb-3 lg:hidden">
              <Badge tone="brand">{getProjectCategoryLabel(project.categoryId)}</Badge>
              {project.status ? <Badge tone="status">{project.status}</Badge> : null}
              {project.tags.map((tag) => (
                <Badge key={tag}>{tag}</Badge>
              ))}
            </div>

            <h1 className="font-display text-3xl lg:text-4xl xl:text-5xl font-bold text-white">
              {project.title}
            </h1>
            {/* `content` (paragraphs + inline images, in story order) takes
                over from the single `longDescription` paragraph when
                present — see `ProjectContentBlock` in `src/types/index.ts`.
                Only paragraphs get the `max-w-3xl` reading-width cap;
                images span the full column like the cover image and
                gallery above/below, instead of being squeezed narrow. */}
            {project.content && project.content.length > 0 ? (
              <div className="mt-4 space-y-5 lg:space-y-6">
                {project.content.map((block, i) =>
                  block.type === 'paragraph' ? (
                    <p
                      key={i}
                      className="max-w-3xl text-slate-300 lg:text-lg xl:text-xl leading-relaxed text-left"
                    >
                      {block.text}
                    </p>
                  ) : (
                    <figure key={i}>
                      <img
                        src={block.image}
                        alt={block.alt}
                        loading="lazy"
                        className="w-full rounded-2xl border border-surface-border object-cover"
                      />
                      {block.caption ? (
                        <figcaption className="mt-2 text-sm text-slate-500">{block.caption}</figcaption>
                      ) : null}
                    </figure>
                  ),
                )}
              </div>
            ) : (
              <p className="mt-4 max-w-3xl text-slate-300 lg:text-lg xl:text-xl leading-relaxed text-left">
                {project.longDescription ?? project.description}
              </p>
            )}

            {project.highlights && project.highlights.length > 0 ? (
              <Card className="mt-6 lg:mt-8">
                <h2 className="font-display text-base lg:text-lg font-semibold text-white mb-3">
                  Detalles del proyecto
                </h2>
                <ul className="space-y-2">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex gap-2 text-sm lg:text-base text-slate-300">
                      <span className="text-brand-400" aria-hidden>
                        •
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            ) : null}

            {project.documents && project.documents.length > 0 ? (
              <Card className="mt-6 lg:mt-8">
                <h2 className="font-display text-base lg:text-lg font-semibold text-white mb-3 flex items-center gap-2">
                  <HiOutlineDocumentText className="h-5 w-5 text-brand-300" aria-hidden /> Documentos
                </h2>
                <div className="flex flex-wrap gap-3">
                  {project.documents.map((doc) => (
                    <a
                      key={doc.url}
                      href={doc.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-slate-100 hover:bg-white/10 transition-colors"
                    >
                      <HiOutlineDocumentText className="h-4 w-4" aria-hidden /> {doc.label}
                    </a>
                  ))}
                </div>
              </Card>
            ) : null}

            {linkedExperience ? (
              <Link
                to={`/experiencia/${linkedExperience.id}`}
                className="mt-6 lg:hidden flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
              >
                <HiOutlineBriefcase className="h-5 w-5 flex-shrink-0 text-brand-300" aria-hidden />
                <span>
                  Parte de <span className="font-semibold text-white">{linkedExperience.role}</span> en{' '}
                  {linkedExperience.organization}
                </span>
              </Link>
            ) : null}

            {hasLinks ? (
              <div className="mt-6 lg:hidden flex flex-wrap gap-3">
                {project.repoUrl ? (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-100 hover:bg-white/10 transition-colors"
                  >
                    <HiOutlineCodeBracketSquare className="h-4 w-4" aria-hidden /> Ver repositorio
                  </a>
                ) : null}
                {showLiveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-brand-gradient px-5 py-3 text-sm font-semibold text-white shadow-glow hover:opacity-90 transition-opacity"
                  >
                    Ver sitio en vivo <HiArrowUpRight className="h-4 w-4" aria-hidden />
                  </a>
                ) : null}
              </div>
            ) : null}

            <div className="mt-10 lg:mt-12">
              <h2 className="font-display text-base lg:text-lg font-semibold text-white mb-3 flex items-center gap-2">
                <HiOutlinePhoto className="h-5 w-5 text-brand-300" aria-hidden /> Galería
              </h2>
              {project.gallery && project.gallery.length > 0 ? (
                <Carousel items={project.gallery} />
              ) : (
                <Card className="text-center border-dashed">
                  <HiOutlinePhoto className="mx-auto h-6 w-6 text-slate-500" aria-hidden />
                  <p className="mt-2 text-sm text-slate-500">
                    Aún no hay fotos. Agrega <code className="text-brand-300">gallery</code> a
                    este proyecto en <code className="text-brand-300">src/data/projects.ts</code>{' '}
                    para mostrarlas aquí como carrusel.
                  </p>
                </Card>
              )}
            </div>

            {project.videoUrl ? (
              <div className="mt-10 lg:mt-12">
                <h2 className="font-display text-base lg:text-lg font-semibold text-white mb-3 flex items-center gap-2">
                  <HiOutlinePlayCircle className="h-5 w-5 text-brand-300" aria-hidden /> Video de
                  muestra
                </h2>
                <div className="aspect-video w-full overflow-hidden rounded-2xl border border-surface-border">
                  <iframe
                    src={project.videoUrl}
                    title={`Video de muestra: ${project.title}`}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            ) : (
              <Card className="mt-10 lg:mt-12 text-center border-dashed">
                <HiOutlinePlayCircle className="mx-auto h-6 w-6 text-slate-500" aria-hidden />
                <p className="mt-2 text-sm text-slate-500">
                  Video de muestra próximamente. Agrega{' '}
                  <code className="text-brand-300">videoUrl</code> a este proyecto en{' '}
                  <code className="text-brand-300">src/data/projects.ts</code> para mostrarlo
                  aquí.
                </p>
              </Card>
            )}

            {projectTestimonials.length > 0 ? (
              <div className="mt-10 lg:mt-12">
                <h2 className="font-display text-base lg:text-lg font-semibold text-white mb-3 flex items-center gap-2">
                  <HiOutlineChatBubbleLeftRight className="h-5 w-5 text-brand-300" aria-hidden />{' '}
                  Testimonios
                </h2>
                <TestimonialsCarousel items={projectTestimonials} />
              </div>
            ) : null}
          </Reveal>

          {/* Sidebar: category/tags + links, sticky so it stays in view
              while scrolling a long description/gallery. Hidden on
              mobile/tablet, where this info shows inline above instead. */}
          <Reveal delay={0.2} className="hidden lg:block lg:sticky lg:top-28">
            <Card>
              <div className="flex items-center gap-2 mb-4">
                <HiOutlineTag className="h-5 w-5 text-brand-300" aria-hidden />
                <h2 className="font-display text-lg font-semibold text-white">Detalles</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge tone="brand">{getProjectCategoryLabel(project.categoryId)}</Badge>
              {project.status ? <Badge tone="status">{project.status}</Badge> : null}
                {project.tags.map((tag) => (
                  <Badge key={tag}>{tag}</Badge>
                ))}
              </div>

              {hasLinks ? (
                <div className="mt-6 flex flex-col gap-3">
                  {showLiveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-gradient px-5 py-3 text-sm font-semibold text-white shadow-glow hover:opacity-90 transition-opacity"
                    >
                      Ver sitio en vivo <HiArrowUpRight className="h-4 w-4" aria-hidden />
                    </a>
                  ) : null}
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-100 hover:bg-white/10 transition-colors"
                    >
                      <HiOutlineCodeBracketSquare className="h-4 w-4" aria-hidden /> Ver
                      repositorio
                    </a>
                  ) : null}
                </div>
              ) : null}

              {linkedExperience ? (
                <Link
                  to={`/experiencia/${linkedExperience.id}`}
                  className="mt-6 flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
                >
                  <HiOutlineBriefcase className="h-5 w-5 flex-shrink-0 text-brand-300" aria-hidden />
                  <span>
                    Parte de <span className="font-semibold text-white">{linkedExperience.role}</span> en{' '}
                    {linkedExperience.organization}
                  </span>
                </Link>
              ) : null}
            </Card>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
