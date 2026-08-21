import {
  HiOutlineCodeBracketSquare,
  HiOutlineSwatch,
  HiOutlineSparkles,
  HiOutlineCloud,
  HiOutlineWrenchScrewdriver,
  HiArrowUpRight,
} from 'react-icons/hi2'
import type { IconType } from 'react-icons'
import Card from './Card'
import Badge from './Badge'
import type { Tool } from '../../types'

/** Small icon shown per tool, picked from its category — purely decorative. */
const CATEGORY_ICONS: Record<string, IconType> = {
  codigo: HiOutlineCodeBracketSquare,
  diseno: HiOutlineSwatch,
  ia: HiOutlineSparkles,
  hosting: HiOutlineCloud,
}

/**
 * One tool card — a hyperlink out to the tool's site — shared by the
 * homepage teaser (`Tools.tsx`) and the full listing (`/herramientas`,
 * `ToolsPage.tsx`).
 *
 * `categoryLabel` is optional for the same reason as in
 * `CertificateCard`: the full listing filters by category via tabs,
 * so the badge is only useful on the homepage teaser, where tools
 * from several categories show up mixed together.
 */
export default function ToolCard({ tool, categoryLabel }: { tool: Tool; categoryLabel?: string }) {
  const Icon = CATEGORY_ICONS[tool.categoryId] ?? HiOutlineWrenchScrewdriver

  return (
    <a href={tool.url} target="_blank" rel="noreferrer" className="group block h-full">
      <Card className="h-full flex flex-col">
        <div className="flex items-start justify-between gap-3">
          <span className="inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-brand-500/15 text-brand-300 transition-colors group-hover:bg-brand-500/25">
            <Icon className="h-5 w-5" aria-hidden />
          </span>
          <HiArrowUpRight
            className="mt-1 h-4 w-4 flex-shrink-0 text-slate-500 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-300"
            aria-hidden
          />
        </div>

        <h3 className="mt-3 font-display text-sm lg:text-base font-semibold text-white">{tool.name}</h3>
        <p className="mt-1.5 flex-1 text-xs lg:text-sm text-slate-400 line-clamp-3">{tool.description}</p>

        {categoryLabel ? (
          <div className="mt-3">
            <Badge>{categoryLabel}</Badge>
          </div>
        ) : null}
      </Card>
    </a>
  )
}
