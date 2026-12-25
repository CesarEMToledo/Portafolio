import { Link } from 'react-router-dom'
import { HiArrowUpRight, HiOutlineCodeBracketSquare, HiOutlineGlobeAlt } from 'react-icons/hi2'
import type { Project } from '../../types'
import { getProjectCategoryLabel } from '../../data/projectCategories'
import { featureFlags } from '../../data/siteConfig'
import Card from './Card'
import Badge from './Badge'

/** How many tech tags to show before collapsing the rest into a "+N" badge. */
const MAX_VISIBLE_TAGS = 3

/**
 * Project thumbnail card used on both the homepage teaser grid and
 * the full `/proyectos` listing. The whole card links to the
 * project's detail page at `/proyectos/:id`.
 *
 * Every card in a row renders at the same height regardless of how
 * much content its project has: `h-full` here (its grid cell is
 * already stretched to the row's tallest card by CSS Grid's default
 * `align-items: stretch`) plus `line-clamp` on the title and
 * description means a long description gets cut off with an ellipsis
 * instead of growing the card, and only the first few tech tags show
 * — the rest collapse into a "+N" badge. The description wrapper's `flex-1`
 * is what pins the tags/buttons row to the same bottom position on
 * every card, short description or long. Nothing here is actually
 * lost: the full description, full tag list and (if the project has
 * one) the repo/live-site links all live on "Ver más" already — the
 * small icon buttons below are just a shortcut for people who only
 * want the code or the live demo.
 *
 * The live-site icon button only shows when the project has a
 * `liveUrl` AND `featureFlags.liveSiteButton` is on (see
 * `src/data/siteConfig.ts`) — flip that flag off to hide the button
 * everywhere at once (this card and the detail page) without editing
 * every project.
 */
export default function ProjectCard({ project }: { project: Project }) {
  const visibleTags = project.tags.slice(0, MAX_VISIBLE_TAGS)
  const hiddenTagCount = project.tags.length - visibleTags.length
  const showLiveUrl = featureFlags.liveSiteButton && Boolean(project.liveUrl)

  return (
    <Card className="h-full p-0 sm:p-0 lg:p-0 xl:p-0 overflow-hidden flex flex-col group">
      <Link
        to={`/proyectos/${project.id}`}
        className="block relative overflow-hidden flex-shrink-0 bg-surface-200"
      >
        {/* `object-contain` (not `object-cover`) so the whole thumbnail
            is always visible — a fixed short height + `object-cover`
            crops badly on wide website screenshots (landscape,
            ~2:1+), zooming into a random slice instead of showing the
            page. `aspect-video` gives every card a consistent frame
            regardless of the source image's own ratio; any letterbox
            gap is filled by this link's `bg-surface-200`. */}
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full aspect-video object-contain transition-transform duration-500 group-hover:scale-110"
        />
        <span className="absolute top-3 left-3 lg:top-4 lg:left-4 flex flex-wrap gap-1.5">
          {/* Solid backing so the labels stay readable over light screenshots. */}
          <span className="inline-flex rounded-md bg-surface/90"><Badge tone="brand">{getProjectCategoryLabel(project.categoryId)}</Badge></span>
          {project.status ? <span className="inline-flex rounded-md bg-surface/90"><Badge tone="status">{project.status}</Badge></span> : null}
        </span>
      </Link>
      <div className="p-5 lg:p-6 xl:p-7 flex flex-col flex-1">
        <h3 className="font-display text-base lg:text-lg font-semibold text-white line-clamp-2">
          <Link to={`/proyectos/${project.id}`} className="hover:text-brand-300 transition-colors">
            {project.title}
          </Link>
        </h3>
        {/* The wrapper takes the free height: a clamped <p> that stretches
            would show the lines after the ellipsis. */}
        <div className="flex-1">
          <p className="mt-1.5 text-sm lg:text-base text-slate-400 line-clamp-3">{project.description}</p>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-1.5 lg:gap-2">
          {visibleTags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
          {hiddenTagCount > 0 ? <Badge>+{hiddenTagCount}</Badge> : null}
        </div>
        <div className="mt-4 flex items-center justify-between gap-3">
          <Link
            to={`/proyectos/${project.id}`}
            className="inline-flex items-center gap-1 text-sm lg:text-base font-medium text-brand-300 hover:text-brand-200"
          >
            Ver más <HiArrowUpRight className="h-3.5 w-3.5 lg:h-4 lg:w-4" aria-hidden />
          </Link>

          <div className="flex items-center gap-2">
            {showLiveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                title="Ver sitio en vivo"
                aria-label={`Ver sitio en vivo de ${project.title}`}
                className="inline-flex h-8 w-8 lg:h-9 lg:w-9 flex-shrink-0 items-center justify-center rounded-lg border border-brand-400/30 bg-brand-500/10 text-brand-300 transition-colors hover:bg-brand-500/20 hover:text-brand-200"
              >
                <HiOutlineGlobeAlt className="h-4 w-4 lg:h-5 lg:w-5" aria-hidden />
              </a>
            ) : null}
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                title="Ver repositorio"
                aria-label={`Ver repositorio de ${project.title}`}
                className="inline-flex h-8 w-8 lg:h-9 lg:w-9 flex-shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                <HiOutlineCodeBracketSquare className="h-4 w-4 lg:h-5 lg:w-5" aria-hidden />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </Card>
  )
}
