import { HiOutlineNewspaper, HiArrowUpRight, HiArrowRight } from 'react-icons/hi2'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import BlogCard from '../ui/BlogCard'
import NeonLinkButton from '../ui/NeonLinkButton'
import Reveal from '../ui/Reveal'
import { blogPosts } from '../../data/blog'

/** How many posts to show on the homepage teaser before pointing to "Ver todos los blogs". */
const PREVIEW_COUNT = 4

/**
 * "Blog" homepage teaser — a capped preview of the most recent posts
 * (no categories to spread across, unlike Herramientas/Certificados,
 * so this just takes the first `PREVIEW_COUNT` in data order) with a
 * "Ver todos los blogs" link to the full `/blog` listing
 * (`BlogPage.tsx`). Content comes from `src/data/blog.ts`.
 */
export default function Blog() {
  const visiblePosts = blogPosts.slice(0, PREVIEW_COUNT)

  return (
    <section id="blog" className="py-16 lg:py-20 xl:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            icon={HiOutlineNewspaper}
            eyebrow="Blog"
            action={
              <NeonLinkButton to="/blog" className="hidden sm:inline-flex text-sm lg:text-base">
                Ver todos los blogs <HiArrowUpRight className="h-3.5 w-3.5 lg:h-4 lg:w-4" aria-hidden />
              </NeonLinkButton>
            }
          />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-7">
          {visiblePosts.map((post, i) => (
            <Reveal key={post.id} index={i}>
              <BlogCard post={post} />
            </Reveal>
          ))}

          {visiblePosts.length === 0 ? (
            <p className="col-span-full text-sm lg:text-base text-slate-500">Aún no hay publicaciones.</p>
          ) : null}
        </div>

        <div className="mt-8 lg:mt-10 flex sm:hidden justify-center">
          <NeonLinkButton to="/blog" className="text-sm">
            Ver todos los blogs <HiArrowRight className="h-4 w-4" aria-hidden />
          </NeonLinkButton>
        </div>
      </Container>
    </section>
  )
}
