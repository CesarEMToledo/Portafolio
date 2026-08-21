import type { PropsWithChildren } from 'react'

/**
 * Applies the consistent side gutters used by every section, so page
 * width stays in sync across the whole site.
 *
 * Deliberately has NO max-width cap: on wide desktop/ultrawide monitors
 * (2K, 2560px+) a fixed cap left large empty margins on both sides and
 * made the whole site look narrow/shrunk instead of filling the
 * screen. This always spans the full viewport width minus the gutter
 * padding, on any screen size. Individual pieces of body text (e.g.
 * the hero paragraph) keep their own `max-w-*` so long lines don't
 * become hard to read on very wide screens even though the outer
 * layout is full-bleed.
 */
export default function Container({
  children,
  className = '',
}: PropsWithChildren<{ className?: string }>) {
  return (
    <div className={`w-full px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-16 ${className}`}>{children}</div>
  )
}
