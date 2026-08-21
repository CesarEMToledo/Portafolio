import { useState } from 'react'
import { Link } from 'react-router-dom'
import { HiOutlineCalendarDays, HiOutlineNewspaper, HiArrowUpRight } from 'react-icons/hi2'
import Card from './Card'
import Badge from './Badge'
import type { BlogPost } from '../../types'

/**
 * One blog post card — shared by the homepage teaser (`Blog.tsx`) and
 * the full listing (`/blog`, `BlogPage.tsx`). The whole card links to
 * this post's in-site detail page (`/blog/:id`, `BlogDetailPage.tsx`),
 * the same "card teases, detail page tells the whole story" pattern as
 * `ProjectCard`. Falls back to a generic article icon tile if `image`
 * is missing or fails to load, the same way `CertificateCard`'s
 * thumbnail falls back to a PDF icon.
 */
export default function BlogCard({ post }: { post: BlogPost }) {
  const [imageFailed, setImageFailed] = useState(false)
  const showImage = Boolean(post.image) && !imageFailed

  return (
    <Link to={`/blog/${post.id}`} className="group block h-full">
      <Card className="h-full p-0 sm:p-0 lg:p-0 xl:p-0 overflow-hidden flex flex-col">
        <div className="relative flex-shrink-0 overflow-hidden">
          {showImage ? (
            <img
              src={post.image}
              alt={post.title}
              loading="lazy"
              onError={() => setImageFailed(true)}
              className="h-40 w-full object-cover transition-transform duration-500 group-hover:scale-110 lg:h-44"
            />
          ) : (
            <div className="flex h-40 w-full items-center justify-center bg-white/5 lg:h-44">
              <HiOutlineNewspaper className="h-9 w-9 text-brand-400" aria-hidden />
            </div>
          )}
          {post.tag ? (
            <span className="absolute top-3 left-3">
              <Badge tone="brand">{post.tag}</Badge>
            </span>
          ) : null}
        </div>

        <div className="flex flex-1 flex-col p-5 lg:p-6 xl:p-7">
          {post.date ? (
            <p className="inline-flex items-center gap-1 text-xs text-slate-500">
              <HiOutlineCalendarDays className="h-3.5 w-3.5" aria-hidden /> {post.date}
            </p>
          ) : null}

          <h3 className="mt-1 font-display text-sm lg:text-base font-semibold text-white line-clamp-2">
            {post.title}
          </h3>
          <p className="mt-1.5 flex-1 text-xs lg:text-sm text-slate-400 line-clamp-3">{post.excerpt}</p>

          <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-300 transition-colors group-hover:text-brand-200 lg:text-sm">
            Leer más <HiArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </span>
        </div>
      </Card>
    </Link>
  )
}
