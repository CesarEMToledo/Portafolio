import { useMemo, useState } from 'react'
import { HiOutlineNewspaper } from 'react-icons/hi2'
import Container from '../components/ui/Container'
import SectionHeading from '../components/ui/SectionHeading'
import Tabs from '../components/ui/Tabs'
import Reveal from '../components/ui/Reveal'
import BlogCard from '../components/ui/BlogCard'
import { blogPosts } from '../data/blog'

/**
 * "Ver todos los blogs" page (`/blog`) — every post, with a small
 * category menu built automatically from whatever `tag` values are
 * actually in use (same approach as `ProjectsPage.tsx`'s category
 * tabs) — add a post with a brand-new tag and this page adapts on its
 * own, no changes needed here. Posts without a `tag` only show up
 * under "Todos". The homepage's `Blog.tsx` only shows a preview of
 * the first few, with a link here.
 */
export default function BlogPage() {
  const categories = useMemo(() => {
    const unique = Array.from(new Set(blogPosts.map((p) => p.tag).filter((tag): tag is string => Boolean(tag))))
    return [{ id: 'todos', label: 'Todos' }, ...unique.map((tag) => ({ id: tag, label: tag }))]
  }, [])

  const [activeCategory, setActiveCategory] = useState('todos')

  const visiblePosts = useMemo(
    () => (activeCategory === 'todos' ? blogPosts : blogPosts.filter((p) => p.tag === activeCategory)),
    [activeCategory],
  )

  return (
    <section className="py-16 lg:py-20 xl:py-24">
      <Container>
        <Reveal>
          <SectionHeading icon={HiOutlineNewspaper} eyebrow="Blog" title="Todos los blogs" />
        </Reveal>

        {categories.length > 2 ? (
          <Reveal delay={0.1}>
            <div className="mb-8 lg:mb-10">
              <Tabs tabs={categories} activeId={activeCategory} onChange={setActiveCategory} />
            </div>
          </Reveal>
        ) : null}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {visiblePosts.map((post, i) => (
            <Reveal key={post.id} index={i}>
              <BlogCard post={post} />
            </Reveal>
          ))}

          {visiblePosts.length === 0 ? (
            <p className="col-span-full text-sm lg:text-base text-slate-500">
              Aún no hay publicaciones en esta categoría.
            </p>
          ) : null}
        </div>
      </Container>
    </section>
  )
}
