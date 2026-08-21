/**
 * Builds the repeated "track" array behind every auto-scrolling belt
 * on the site (`TestimonialsMarquee`, `TechMarquee`) — the items list
 * repeated enough times that ONE copy is comfortably wider than any
 * realistic monitor, then that whole block duplicated once more so
 * the belt can animate `translateX` from 0% to -50% (or, played with
 * `animation-direction: reverse`, -50% to 0%) and loop invisibly: the
 * instant the animation completes, the second copy is showing exactly
 * what the first copy showed at 0%, so the reset is imperceptible.
 *
 * Why repeat beyond just doubling the list: doubling alone is only
 * seamless if one copy is at least as wide as the viewport. With a
 * short list (or a wide monitor), one copy can end up narrower than
 * the screen — at that point nearly the whole belt is visible at
 * once, so instead of reading as an endless flow, the wrap-around
 * itself becomes visible: content visibly snaps back to the start
 * every cycle instead of the loop point staying safely off-screen.
 * That's exactly the "termina y se corta para volver a iniciar" bug
 * reported after the Tamux testimonial (and its card) were removed,
 * shrinking the testimonials list to 4 — four wide cards no longer
 * filled a wide monitor, so the seam became visible.
 *
 * The fix: repeat the item list `repeats` times per copy so a copy's
 * width safely clears `MIN_SET_WIDTH_PX`, regardless of how few items
 * there are or how wide the screen is. `avgItemWidthPx` should be the
 * rendered width (including its own horizontal margin) of one card at
 * the *largest* responsive breakpoint the card uses — repeating a bit
 * more than strictly needed on narrower screens is harmless (just a
 * few extra, cheap DOM nodes), but under-repeating is what causes the
 * visible seam, so this deliberately errs generous.
 */
const MIN_SET_WIDTH_PX = 4000

export function buildMarqueeTrack<T>(items: T[], avgItemWidthPx: number): { track: T[]; repeats: number } {
  if (items.length === 0) return { track: [], repeats: 1 }

  const setWidth = items.length * avgItemWidthPx
  const repeats = Math.max(1, Math.ceil(MIN_SET_WIDTH_PX / setWidth))
  const oneCopy = Array.from({ length: repeats }, () => items).flat()

  return { track: [...oneCopy, ...oneCopy], repeats }
}
