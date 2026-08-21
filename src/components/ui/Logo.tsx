/**
 * Site logo lockup: the "CEMT." wordmark + gamepad glyph image at
 * `public/images/logo-wordmark.png`, plus a small "PORTAFOLIO"
 * subtitle underneath, matching the reference design's top-left brand
 * block. Kept as one component so the navbar and footer always stay
 * in sync.
 *
 * The wordmark is a real image rather than styled text: it started
 * life as a PNG (background chroma-keyed to transparent and tightly
 * cropped to the glyph's own bounds, so no empty padding is baked
 * into the asset), because that thick neon-outlined lettering +
 * gamepad glyph isn't something any font alone reproduces.
 *
 * Two variants ship because the source art is white-on-transparent,
 * which disappears on the light theme's white navbar: `logo-wordmark.png`
 * (white fill) shows by default, `logo-wordmark-light.png` (dark fill,
 * same violet glow) is swapped in via the `html.light` override in
 * `src/index.css` — the same class-toggle pattern used everywhere else
 * for the light theme, so no theme prop needs to be threaded in here.
 *
 * `size="lg"` renders the wordmark a bit larger than the footer's —
 * used in the navbar, where the brand mark is the anchor of the whole
 * header. The footer keeps the default smaller size since there it
 * sits inline next to the copyright line rather than standing alone.
 */
export default function Logo({
  withSubtitle = true,
  size = 'md',
}: {
  withSubtitle?: boolean
  size?: 'md' | 'lg'
}) {
  const imgClass =
    size === 'lg'
      ? 'logo-wordmark h-10 sm:h-11 lg:h-12 w-auto'
      : 'logo-wordmark h-9 sm:h-10 lg:h-11 w-auto'
  const subtitleClass =
    size === 'lg'
      ? 'mt-0.5 text-xs sm:text-sm font-semibold tracking-[0.3em] text-slate-400'
      : 'mt-0.5 text-[10px] sm:text-xs font-semibold tracking-[0.3em] text-slate-400'

  return (
    <span className="inline-flex flex-col items-start leading-none">
      <img src="/images/logo-wordmark.png" alt="CEMT." className={imgClass} />
      {withSubtitle ? <span className={subtitleClass}>PORTAFOLIO</span> : null}
    </span>
  )
}
