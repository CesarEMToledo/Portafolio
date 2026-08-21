import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

export interface TypewriterSegment {
  text: string
  /** Applied to this segment's <span> — e.g. a color/gradient class. */
  className?: string
}

interface TypewriterProps {
  /** Each segment renders on its own line, in the order given. */
  segments: TypewriterSegment[]
  /** Milliseconds between each revealed character. */
  speed?: number
  /** Milliseconds to wait before the first character appears. */
  startDelay?: number
  className?: string
}

/**
 * Classic typewriter effect: reveals `segments` one character at a
 * time with a blinking caret, instead of the fade/slide-up used
 * everywhere else in the site (see `Reveal.tsx`) — built for the hero
 * name so it reads as "being typed" rather than fading in.
 *
 * Each segment renders on its own line (there's a line break between
 * segments) — pass one segment per line, e.g. first name / last name.
 *
 * Respects `prefers-reduced-motion`: the full text renders immediately
 * with no animation and no caret, via framer-motion's
 * `useReducedMotion` — the same source of truth `Reveal.tsx` uses.
 *
 * Accessibility: the animated characters are marked `aria-hidden`,
 * with a visually-hidden (`sr-only`) element carrying the full, final
 * text right next to them — screen readers get the whole name at once
 * instead of a stream of partial mid-typing updates.
 *
 * No layout shift while typing: a segment's text can wrap onto a
 * second line partway through being typed (e.g. once enough letters
 * of "CÉSAR EMMANUEL" are on screen), which grows the hero heading's
 * height *after* the page has already painted. On browsers that try
 * to "helpfully" keep whatever's on screen from jumping around when
 * that happens (Chromium's CSS scroll anchoring, and similar
 * heuristics in other engines — notably iOS/Safari, which doesn't
 * support the `overflow-anchor` CSS property used to opt out of the
 * Chromium behavior elsewhere in this codebase), that compensation
 * can drag the *whole page's scroll position* down mid-animation —
 * which is what made the site look like it "starts lower" on load.
 * The fix here is to remove the layout shift at its source instead of
 * fighting each browser's own scroll-compensation quirks: an
 * invisible copy of the fully-typed text is rendered first, in normal
 * flow, so the heading claims its final height immediately; the
 * animated text is then stacked exactly on top of it via CSS grid, so
 * typing never changes the box's size at all.
 */
export default function Typewriter({ segments, speed = 55, startDelay = 300, className = '' }: TypewriterProps) {
  const reduceMotion = useReducedMotion()
  const fullLength = segments.reduce((sum, s) => sum + s.text.length, 0)
  const [visibleChars, setVisibleChars] = useState(reduceMotion ? fullLength : 0)

  useEffect(() => {
    if (reduceMotion) return

    setVisibleChars(0)
    let charIndex = 0
    let intervalId: number | undefined

    const timeoutId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        charIndex += 1
        setVisibleChars(charIndex)
        if (charIndex >= fullLength && intervalId !== undefined) {
          window.clearInterval(intervalId)
        }
      }, speed)
    }, startDelay)

    return () => {
      window.clearTimeout(timeoutId)
      if (intervalId !== undefined) window.clearInterval(intervalId)
    }
    // Re-run only if the animation's own parameters change, not on
    // every re-render (segments is a fresh array each render otherwise).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fullLength, speed, startDelay, reduceMotion])

  let remaining = visibleChars
  const segsWithVisible = segments.map((seg) => {
    const take = Math.max(0, Math.min(seg.text.length, remaining))
    remaining -= take
    return { ...seg, visibleText: seg.text.slice(0, take), full: take === seg.text.length }
  })

  const firstUnfinished = segsWithVisible.findIndex((s) => !s.full)
  const activeIndex = firstUnfinished === -1 ? segsWithVisible.length - 1 : firstUnfinished
  const showCaret = !reduceMotion

  const fullText = segments.map((s) => s.text).join(' ')

  return (
    <span className={`grid ${className}`}>
      {/* Sizer: the full, final text, invisible but still in normal
          flow (`invisible`, not `hidden`) so it reserves the heading's
          eventual height right from the first render — see the doc
          comment above for why. Stacked with the animated layer below
          via `grid-area: 1 / 1` (both children share the same single
          grid cell instead of one being `position: absolute`, which
          would otherwise need an explicit `width` to wrap identically
          to this sizer). */}
      <span aria-hidden="true" className="invisible [grid-area:1/1]">
        {segments.map((seg, i) => (
          <span key={i}>
            <span className={seg.className}>{seg.text}</span>
            {i < segments.length - 1 ? <br /> : null}
          </span>
        ))}
      </span>

      <span aria-hidden="true" className="[grid-area:1/1]">
        {segsWithVisible.map((seg, i) => (
          <span key={i}>
            <span className={seg.className}>
              {seg.visibleText}
              {showCaret && i === activeIndex ? (
                <span className="ml-0.5 -mb-0.5 inline-block h-[0.8em] w-[3px] align-middle bg-brand-400 animate-caret-blink lg:w-[4px]" />
              ) : null}
            </span>
            {i < segsWithVisible.length - 1 ? <br /> : null}
          </span>
        ))}
      </span>

      <span className="sr-only">{fullText}</span>
    </span>
  )
}
