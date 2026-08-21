import { Fragment } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  HiArrowLeft,
  HiOutlineCalendarDays,
  HiOutlineTag,
  HiOutlinePlayCircle,
  HiOutlineShoppingBag,
  HiArrowUpRight,
} from 'react-icons/hi2'
import Container from '../components/ui/Container'
import Badge from '../components/ui/Badge'
import Card from '../components/ui/Card'
import Reveal from '../components/ui/Reveal'
import NotFoundPage from './NotFoundPage'
import { blogPosts } from '../data/blog'

/**
 * Blog post detail page (`/blog/:id`), reached via "Leer más" on a
 * `BlogCard`. Renders the full `content` (falls back to just
 * `excerpt` as a single paragraph if a post doesn't have `content`
 * yet), plus whichever of these optional pieces the post has:
 *
 * - `url`           → "Ver publicación original" button (cross-posted elsewhere)
 * - `videoUrl`      → an embedded video, e.g. a review or demo
 * - `purchaseLinks` → one button per entry, for posts promoting a
 *                      product for sale (a build log, a gear review...)
 * - `inlineImages`  → extra illustrations dropped inside the body,
 *                      right after the paragraph they reference
 *                      (`afterParagraph`), so a long article isn't
 *                      just a wall of text
 *
 * Layout: same two-column pattern as the other detail pages
 * (`ProjectDetailPage`, `ExperienceDetailPage`) — main content on the
 * left, sticky sidebar (date/category/original link/purchase links)
 * on the right, so the whole site's detail pages feel like one
 * consistent template. The whole grid is capped at `max-w-7xl` and
 * centered (`mx-auto`) — on ultrawide monitors an uncapped `1fr`
 * column let the text column balloon far past a comfortable reading
 * width while the `max-w-3xl` paragraphs stayed pinned to its left
 * edge, so the article read as "everything crammed in the top-left
 * corner" with a huge dead void before the sidebar. Capping the whole
 * grid keeps that gap reasonable at any viewport width.
 */
export default function BlogDetailPage() {
  const { id } = useParams<{ id: string }>()
  const post = blogPosts.find((p) => p.id === id)

  if (!post) return <NotFoundPage />

  const paragraphs = post.content && post.content.length > 0 ? post.content : [post.excerpt]
  const hasPurchaseLinks = Boolean(post.purchaseLinks && post.purchaseLinks.length > 0)

  return (
    <section className="py-12 lg:py-16 xl:py-20">
      <Container>
        <Reveal>
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-sm lg:text-base font-medium text-slate-400 hover:text-brand-300 mb-6 lg:mb-8"
          >
            <HiArrowLeft className="h-4 w-4" aria-hidden /> Volver al blog
          </Link>
        </Reveal>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_320px] xl:grid-cols-[1fr_360px] gap-8 lg:gap-10 xl:gap-12 items-start">
          <Reveal delay={0.1}>
            {post.image ? (
              <div className="rounded-2xl overflow-hidden mb-6">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-56 sm:h-72 lg:h-80 xl:h-96 object-cover"
                />
              </div>
            ) : null}

            <div className="flex flex-wrap items-center gap-2 mb-3 lg:hidden">
              {post.tag ? <Badge tone="brand">{post.tag}</Badge> : null}
              {post.date ? <Badge>{post.date}</Badge> : null}
            </div>

            <h1 className="font-display text-3xl lg:text-4xl xl:text-5xl font-bold text-white">
              {post.title}
            </h1>

            <div className="mt-6 max-w-3xl space-y-4">
              {paragraphs.map((paragraph, i) => (
                <Fragment key={i}>
                  <p className="text-slate-300 lg:text-lg xl:text-xl leading-relaxed text-left">
                    {paragraph}
                  </p>
                  {post.inlineImages
                    ?.filter((img) => img.afterParagraph === i)
                    .map((img, j) => (
                      <figure key={j} className="!mt-6 lg:!mt-8">
                        <img
                          src={img.src}
                          alt={img.caption ?? post.title}
                          className="w-full rounded-2xl border border-surface-border"
                          loading="lazy"
                        />
                        {img.caption ? (
                          <figcaption className="mt-2 text-center text-xs lg:text-sm text-slate-500">
                            {img.caption}
                          </figcaption>
                        ) : null}
                      </figure>
                    ))}
                </Fragment>
              ))}
            </div>

            {post.url ? (
              <div className="mt-8 lg:hidden">
                <a
                  href={post.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-gradient px-5 py-3 text-sm font-semibold text-white shadow-glow hover:opacity-90 transition-opacity"
                >
                  Ver publicación original <HiArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
              </div>
            ) : null}

            {post.videoUrl ? (
              <div className="mt-10 lg:mt-12">
                <h2 className="font-display text-base lg:text-lg font-semibold text-white mb-3 flex items-center gap-2">
                  <HiOutlinePlayCircle className="h-5 w-5 text-brand-300" aria-hidden /> Video
                </h2>
                <div className="aspect-video w-full overflow-hidden rounded-2xl border border-surface-border">
                  <iframe
                    src={post.videoUrl}
                    title={`Video: ${post.title}`}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            ) : null}

            {hasPurchaseLinks ? (
              <div className="mt-10 lg:mt-12 lg:hidden">
                <h2 className="font-display text-base lg:text-lg font-semibold text-white mb-3 flex items-center gap-2">
                  <HiOutlineShoppingBag className="h-5 w-5 text-brand-300" aria-hidden /> ¿Dónde comprarlo?
                </h2>
                <div className="flex flex-col gap-3">
                  {post.purchaseLinks!.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-gradient px-5 py-3 text-sm font-semibold text-white shadow-glow hover:opacity-90 transition-opacity"
                    >
                      {link.label} <HiArrowUpRight className="h-4 w-4" aria-hidden />
                    </a>
                  ))}
                </div>
              </div>
            ) : null}
          </Reveal>

          {/* Sidebar: date/category/original-link + purchase links,
              sticky so it stays in view while scrolling a long article.
              Hidden on mobile/tablet, where this info shows inline
              above instead. */}
          <Reveal delay={0.2} className="hidden lg:flex lg:flex-col lg:gap-6 lg:sticky lg:top-28">
            <Card>
              <div className="flex items-center gap-2 mb-4">
                <HiOutlineTag className="h-5 w-5 text-brand-300" aria-hidden />
                <h2 className="font-display text-lg font-semibold text-white">Publicación</h2>
              </div>

              {post.tag ? (
                <div className="flex flex-col gap-2 text-sm">
                  <p className="text-slate-500">Categoría</p>
                  <Badge tone="brand">{post.tag}</Badge>
                </div>
              ) : null}

              {post.date ? (
                <div className="mt-4 flex flex-col gap-2 text-sm">
                  <p className="text-slate-500">Fecha</p>
                  <span className="inline-flex items-center gap-1.5 text-slate-300">
                    <HiOutlineCalendarDays className="h-4 w-4 text-brand-400" aria-hidden /> {post.date}
                  </span>
                </div>
              ) : null}

              {post.url ? (
                <a
                  href={post.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-gradient px-5 py-3 text-sm font-semibold text-white shadow-glow hover:opacity-90 transition-opacity"
                >
                  Ver publicación original <HiArrowUpRight className="h-4 w-4" aria-hidden />
                </a>
              ) : null}
            </Card>

            {hasPurchaseLinks ? (
              <Card>
                <div className="flex items-center gap-2 mb-4">
                  <HiOutlineShoppingBag className="h-5 w-5 text-brand-300" aria-hidden />
                  <h2 className="font-display text-lg font-semibold text-white">¿Dónde comprarlo?</h2>
                </div>
                <div className="flex flex-col gap-3">
                  {post.purchaseLinks!.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-gradient px-5 py-3 text-sm font-semibold text-white shadow-glow hover:opacity-90 transition-opacity"
                    >
                      {link.label} <HiArrowUpRight className="h-4 w-4" aria-hidden />
                    </a>
                  ))}
                </div>
              </Card>
            ) : null}
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
