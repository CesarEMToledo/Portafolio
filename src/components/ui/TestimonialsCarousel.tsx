import { useState } from 'react'
import { HiChevronLeft, HiChevronRight, HiStar, HiOutlineChatBubbleLeftRight } from 'react-icons/hi2'
import Badge from './Badge'
import type { Testimonial } from '../../types'

/** Turns "[Nombre del cliente]" or "Ana López" into "AL" / "?" for the avatar chip. */
function initials(name: string) {
  const clean = name.replace(/[[\]]/g, '').trim()
  const parts = clean.split(/\s+/).filter(Boolean)
  const letters = parts.slice(0, 2).map((word) => word[0]?.toUpperCase())
  return letters.join('') || '?'
}

/**
 * One-at-a-time review carousel: a centered quote card plus prev/next
 * controls and dot indicators below it (kept off the card itself so
 * the arrows never overlap the quote text). Reused by both the
 * homepage "Testimonios" section (all reviews) and each project's
 * detail page (only the reviews whose `projectId` matches).
 *
 * The card spans the full width of its container rather than being
 * capped — only the inner text block gets a `max-w` — so it never
 * leaves a dead gap beside it on ultra-wide screens (see the layout
 * notes in `AboutMe.tsx` / the detail pages for the same rule).
 */
export default function TestimonialsCarousel({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0)

  if (items.length === 0) return null

  const go = (delta: number) => setIndex((i) => (i + delta + items.length) % items.length)
  const current = items[index]

  return (
    <div>
      <div className="surface-card p-8 sm:p-10 lg:p-14 xl:p-16 text-center">
        <div className="max-w-2xl mx-auto">
          <HiOutlineChatBubbleLeftRight
            className="mx-auto h-8 w-8 lg:h-10 lg:w-10 text-brand-500/40"
            aria-hidden
          />

          {current.rating ? (
            <div className="mt-4 flex items-center justify-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <HiStar
                  key={i}
                  className={`h-4 w-4 lg:h-5 lg:w-5 ${
                    i < current.rating! ? 'text-brand-400' : 'text-white/10'
                  }`}
                  aria-hidden
                />
              ))}
            </div>
          ) : null}

          <p className="mt-5 lg:mt-6 font-display text-lg sm:text-xl lg:text-2xl xl:text-3xl text-slate-100 leading-relaxed">
            &ldquo;{current.quote}&rdquo;
          </p>

          <div className="mt-6 lg:mt-8 flex flex-col items-center gap-3">
            <span className="inline-flex h-12 w-12 lg:h-14 lg:w-14 flex-shrink-0 items-center justify-center rounded-full bg-brand-gradient text-base lg:text-lg font-semibold text-white">
              {initials(current.name)}
            </span>
            <div>
              <p className="text-sm lg:text-base font-semibold text-white">{current.name}</p>
              <p className="text-xs lg:text-sm text-slate-400">{current.role}</p>
            </div>
            <Badge tone="brand">{current.tag}</Badge>
          </div>
        </div>
      </div>

      {items.length > 1 ? (
        <div className="mt-5 lg:mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Reseña anterior"
            className="inline-flex h-9 w-9 lg:h-10 lg:w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-colors hover:bg-white/10"
          >
            <HiChevronLeft className="h-5 w-5" aria-hidden />
          </button>

          <div className="flex items-center gap-1.5">
            {items.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Ir a la reseña ${i + 1}`}
                aria-current={i === index}
                className={`h-1.5 rounded-full transition-all ${
                  i === index ? 'w-6 bg-brand-400' : 'w-1.5 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Siguiente reseña"
            className="inline-flex h-9 w-9 lg:h-10 lg:w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-colors hover:bg-white/10"
          >
            <HiChevronRight className="h-5 w-5" aria-hidden />
          </button>
        </div>
      ) : null}
    </div>
  )
}
