import { useMemo, useState } from 'react'
import { HiOutlineWrenchScrewdriver } from 'react-icons/hi2'
import Container from '../components/ui/Container'
import SectionHeading from '../components/ui/SectionHeading'
import Tabs from '../components/ui/Tabs'
import Reveal from '../components/ui/Reveal'
import ToolCard from '../components/ui/ToolCard'
import { toolCategories, tools } from '../data/tools'

/**
 * "Ver todas las herramientas" page (`/herramientas`) — the full
 * category-tabbed grid. The homepage's `Tools.tsx` only shows a
 * capped preview with a link here, same relationship as
 * `ProjectsPage.tsx` to the homepage's `Projects.tsx` teaser.
 */
export default function ToolsPage() {
  const [activeCategory, setActiveCategory] = useState(toolCategories[0]?.id ?? '')

  const visibleTools = useMemo(
    () => tools.filter((tool) => tool.categoryId === activeCategory),
    [activeCategory],
  )

  return (
    <section className="py-16 lg:py-20 xl:py-24">
      <Container>
        <Reveal>
          <SectionHeading icon={HiOutlineWrenchScrewdriver} eyebrow="Herramientas" title="Todas las herramientas" />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mb-6 lg:mb-8">
            <Tabs tabs={toolCategories} activeId={activeCategory} onChange={setActiveCategory} />
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-7">
          {visibleTools.map((tool, i) => (
            <Reveal key={tool.id} index={i}>
              <ToolCard tool={tool} />
            </Reveal>
          ))}

          {visibleTools.length === 0 ? (
            <p className="col-span-full text-sm lg:text-base text-slate-500">
              Aún no hay herramientas en esta categoría.
            </p>
          ) : null}
        </div>
      </Container>
    </section>
  )
}
