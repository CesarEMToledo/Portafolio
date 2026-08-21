import { useMemo } from 'react'
import { HiOutlineWrenchScrewdriver, HiArrowUpRight, HiArrowRight } from 'react-icons/hi2'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import ToolCard from '../ui/ToolCard'
import NeonLinkButton from '../ui/NeonLinkButton'
import Reveal from '../ui/Reveal'
import { toolCategories, tools } from '../../data/tools'
import { pickPreviewByCategory } from '../../lib/previewSelection'

/** How many tools to show on the homepage teaser before pointing to "Ver todas las herramientas". */
const PREVIEW_COUNT = 4

/**
 * "Herramientas" homepage teaser — hipervínculos a las herramientas
 * que más uso para resolver problemas. Like `Certificates.tsx`, this
 * shows a capped, round-robin preview across categories
 * (`pickPreviewByCategory`) with a category badge on each card
 * instead of filter tabs, plus a "Ver todas las herramientas" link to
 * the full `/herramientas` listing (`ToolsPage.tsx`), which keeps the
 * tabs + full-grid experience.
 */
export default function Tools() {
  const categoryLabelById = useMemo(() => new Map(toolCategories.map((c) => [c.id, c.label])), [])

  const visibleTools = useMemo(
    () => pickPreviewByCategory(tools, (tool) => tool.categoryId, PREVIEW_COUNT),
    [],
  )

  return (
    <section id="herramientas" className="py-16 lg:py-20 xl:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            icon={HiOutlineWrenchScrewdriver}
            eyebrow="Herramientas"
            action={
              <NeonLinkButton to="/herramientas" className="hidden sm:inline-flex text-sm lg:text-base">
                Ver todas las herramientas <HiArrowUpRight className="h-3.5 w-3.5 lg:h-4 lg:w-4" aria-hidden />
              </NeonLinkButton>
            }
          />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-7">
          {visibleTools.map((tool, i) => (
            <Reveal key={tool.id} index={i}>
              <ToolCard tool={tool} categoryLabel={categoryLabelById.get(tool.categoryId)} />
            </Reveal>
          ))}

          {visibleTools.length === 0 ? (
            <p className="col-span-full text-sm lg:text-base text-slate-500">Aún no hay herramientas agregadas.</p>
          ) : null}
        </div>

        <div className="mt-8 lg:mt-10 flex sm:hidden justify-center">
          <NeonLinkButton to="/herramientas" className="text-sm">
            Ver todas las herramientas <HiArrowRight className="h-4 w-4" aria-hidden />
          </NeonLinkButton>
        </div>
      </Container>
    </section>
  )
}
