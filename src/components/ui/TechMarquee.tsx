import type { CSSProperties } from 'react'
import { buildMarqueeTrack } from '../../lib/marquee'
import type { TechItem } from '../../types'

/** Rendered width of one `TechCard`, including its own horizontal margin,
 * at the largest breakpoint it uses (`lg:w-28` = 112px + `lg:mx-2.5` = 20px).
 * Used to make sure the belt always repeats enough copies to stay seamless
 * — see `buildMarqueeTrack` in `src/lib/marquee.ts`. */
const CARD_WIDTH_PX = 112 + 20

function TechCard({ item }: { item: TechItem }) {
  const Icon = item.icon
  return (
    <div
      title={item.name}
      className="mx-2 lg:mx-2.5 w-20 sm:w-24 lg:w-28 flex-shrink-0 flex flex-col items-center gap-1.5 lg:gap-2 rounded-xl border border-white/5 bg-white/[0.03] py-3 lg:py-4 transition-all duration-300 hover:border-brand-500/30 hover:-translate-y-0.5 hover:bg-white/[0.05]"
    >
      <Icon className={`h-6 w-6 lg:h-8 lg:w-8 ${item.colorClass ?? 'text-slate-200'}`} aria-hidden />
      <span className="text-[11px] lg:text-xs text-slate-400 text-center leading-tight px-1">{item.name}</span>
    </div>
  )
}

function MarqueeRow({ items, reverse }: { items: TechItem[]; reverse?: boolean }) {
  const { track, repeats } = buildMarqueeTrack(items, CARD_WIDTH_PX)

  return (
    <div className="tech-marquee-viewport">
      <div
        className={`tech-marquee-track${reverse ? ' tech-marquee-track--reverse' : ''}`}
        style={{ '--marquee-duration': `${items.length * repeats * 2.4}s` } as CSSProperties}
      >
        {track.map((item, i) => (
          <TechCard key={`${item.name}-${i}`} item={item} />
        ))}
      </div>
    </div>
  )
}

/**
 * Auto-scrolling "conveyor belt" of technology badges for "Tecnologías
 * que uso" (see `Experience.tsx`) — same technique as the homepage
 * `TestimonialsMarquee`: `items` repeated enough times to safely
 * clear the screen width (`buildMarqueeTrack`, see
 * `src/lib/marquee.ts`), that whole block rendered twice back to
 * back, then `.tech-marquee-track` (see index.css) animates
 * `translateX` from 0% to -50%, so the loop is invisible — no visible
 * "cut" back to the start — and it reads as one continuous belt no
 * matter how few technologies there are or how wide the screen is.
 * Moves on its own, no arrows/dots, pauses on hover/focus, and is
 * disabled under `prefers-reduced-motion` (also in index.css).
 *
 * Two rows, same `items` list, moving opposite ways: the top row
 * plays the belt animation forward (left, "de principio a fin") and
 * the bottom row plays the exact same animation with
 * `animation-direction: reverse` (`.tech-marquee-track--reverse`, see
 * index.css) so it runs "de fin a principio" — right instead of left.
 * That was a deliberate request: with everything moving one way, a
 * given technology is only ever readable for a moment as it crosses
 * the belt; having a second row run backwards means every technology
 * is visible crossing in *some* direction at any given instant, so
 * scanning the whole list takes less time.
 *
 * Unlike the old static icon grid this replaced, the belt's width
 * doesn't grow with the list — add as many technologies as you want
 * to `techStack` in `src/data/skills.ts` and the section still fits
 * in the same space, it just makes each belt longer (and a bit
 * slower, since the animation duration scales with the item count so
 * the speed — pixels per second — stays roughly constant).
 */
export default function TechMarquee({ items }: { items: TechItem[] }) {
  if (items.length === 0) return null

  return (
    <div className="space-y-3 lg:space-y-4">
      <MarqueeRow items={items} />
      <MarqueeRow items={items} reverse />
    </div>
  )
}
