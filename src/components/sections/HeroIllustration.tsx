/**
 * Hero artwork: the "gamer/coder at a multi-monitor desk" illustration
 * at `public/images/hero.jpg`, matching the reference design almost
 * frame-for-frame (samurai kanji hoodie, GAME OVER + gamepad neon
 * signs, night skyline through the window).
 *
 * Positioning matches the reference: a full-bleed banner above the
 * copy on mobile/tablet (normal document flow), and — on desktop — a
 * background right-docked with a FIXED pixel left offset
 * (`lg:left-[680px] lg:right-0`), not a percentage width. That's
 * deliberate: the copy column (headline, badge, paragraph) has a fixed
 * `max-w-xl`, so its right edge sits at the same pixel offset from the
 * left on every screen size — a percentage-based image width would
 * leave an ever-growing gap on wide/ultrawide monitors (or, sized down
 * to avoid that, an ever-shrinking image on laptop screens). Anchoring
 * by a fixed left offset instead means the art always starts right
 * next to the copy AND grows to fill whatever space is left on wider
 * screens, rather than both problems at once.
 *
 * `.hero-fade-x` (see index.css) uses fixed-pixel gradient stops (not
 * percentages) so the artwork reaches full visibility a fixed ~200px
 * past this left offset on every screen size — close enough to the
 * copy to feel like one continuous scene, without ever sitting behind
 * a letter.
 *
 * To swap in different artwork later, just replace
 * `public/images/hero.jpg` — this component needs no other changes.
 */
export default function HeroIllustration() {
  return (
    <div className="relative lg:absolute lg:inset-y-0 lg:left-[680px] lg:right-0">
      <img
        src="/images/hero.jpg"
        alt="Ilustración de César frente a su setup de escritorio con múltiples monitores, ambientada en neón violeta"
        className="w-full h-64 sm:h-80 lg:h-full object-cover object-[50%_15%]"
      />

      {/* Bottom-up fade on mobile/tablet, where the banner sits above the
          copy instead of behind it. Uses the `.hero-fade-y` custom class
          (see index.css) instead of Tailwind's from-/to- gradient
          utilities so it stays correct in both themes. */}
      <div className="absolute inset-0 hero-fade-y lg:hidden" />

      {/* Desktop: soft fade along the artwork's own left edge so it
          blends into the page background at the seam instead of a hard
          vertical line, plus a bottom fade into the section below. */}
      <div className="hidden lg:block absolute inset-0 hero-fade-x" />
      <div className="hidden lg:block pointer-events-none absolute inset-x-0 bottom-0 h-1/3 hero-fade-bottom" />
    </div>
  )
}
