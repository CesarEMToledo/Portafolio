import type { CSSProperties } from 'react'
import { HiStar } from 'react-icons/hi2'
import Badge from './Badge'
import { buildMarqueeTrack } from '../../lib/marquee'
import type { Testimonial } from '../../types'

/** Rendered width of one `TestimonialCard`, including its own horizontal
 * margin, at the largest breakpoint it uses (`lg:w-80` = 320px + `lg:mx-3`
 * = 24px). Used to make sure the belt always repeats enough copies to
 * stay seamless — see `buildMarqueeTrack` in `src/lib/marquee.ts`. */
const CARD_WIDTH_PX = 320 + 24

/** Turns "[Nombre del cliente]" or "Ana López" into "AL" / "?" for the avatar chip. */
function initials(name: string) {
  const clean = name.replace(/[[\]]/g, '').trim()
  const parts = clean.split(/\s+/).filter(Boolean)
  const letters = parts.slice(0, 2).map((word) => word[0]?.toUpperCase())
  return letters.join('') || '?'
}

function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <div className="mx-2.5 lg:mx-3 w-64 sm:w-72 lg:w-80 flex-shrink-0 surface-card p-5 lg:p-6">
      {item.rating ? (
        <div className="flex items-center gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <HiStar
              key={i}
              className={`h-3.5 w-3.5 ${i < item.rating! ? 'text-brand-400' : 'text-white/10'}`}
              aria-hidden
            />
          ))}
        </div>
      ) : null}

      <p className="mt-3 text-sm text-slate-300 leading-relaxed line-clamp-4">&ldquo;{item.quote}&rdquo;</p>

      <div className="mt-4 flex items-center gap-3">
        <span className="inline-flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-brand-gradient text-xs font-semibold text-white">
          {initials(item.name)}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-white">{item.name}</p>
          <p className="truncate text-xs text-slate-400">{item.role}</p>
        </div>
      </div>

      <div className="mt-3">
        <Badge tone="brand">{item.tag}</Badge>
      </div>
    </div>
  )
}

/**
 * Auto-scrolling "conveyor belt" of testimonial cards for the homepage
 * — moves continuously on its own, no arrows/dots, roughly 3 small
 * cards visible at once on desktop. Only used here; the project
 * detail pages still use the bigger, one-at-a-time
 * `TestimonialsCarousel` since that one's meant to be read in full.
 *
 * How the loop works: `items` is repeated enough times to safely
 * clear the screen width (`buildMarqueeTrack`, see
 * `src/lib/marquee.ts` for why a short list needs repeating more than
 * once), then that whole block is rendered twice back to back, and
 * `.testimonials-marquee-track` (see index.css) animates `translateX`
 * from 0 to -50% — since the second copy is an exact duplicate of the
 * first, the instant the animation completes it's showing exactly
 * what frame 0 showed, so the jump back to 0% is invisible and it
 * reads as one continuous belt with no visible "cut" back to the
 * start, however few testimonials there are or however wide the
 * screen is. The animation duration scales with the total repeated
 * length (`--marquee-duration`) so the belt keeps a constant,
 * unhurried speed no matter how many reviews get added to
 * `src/data/testimonials.ts`. Pauses on hover/focus so a reader can
 * actually finish a card, and is disabled under
 * `prefers-reduced-motion` (also in index.css).
 */
export default function TestimonialsMarquee({ items }: { items: Testimonial[] }) {
  if (items.length === 0) return null

  const { track, repeats } = buildMarqueeTrack(items, CARD_WIDTH_PX)

  return (
    <div className="testimonials-marquee-viewport -mx-4 sm:-mx-6 lg:-mx-8 xl:-mx-10 2xl:-mx-16">
      <div
        className="testimonials-marquee-track"
        style={{ '--marquee-duration': `${items.length * repeats * 6}s` } as CSSProperties}
      >
        {track.map((item, i) => (
          <TestimonialCard key={`${item.id}-${i}`} item={item} />
        ))}
      </div>
    </div>
  )
}
