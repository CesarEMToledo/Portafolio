import type { PropsWithChildren } from 'react'
import { Link } from 'react-router-dom'

/**
 * A pill-shaped link with a neon-purple border that flickers on/off,
 * like a neon sign with a loose connection ("falso contacto") — used
 * to make the "Ver todos los proyectos" CTA stand out from the rest
 * of the page. A dim base border is always visible (so the button
 * never reads as broken/invisible), while a brighter glowing copy of
 * the border flickers on top of it; the flicker keyframes
 * (`neon-flicker`) live in `tailwind.config.js`.
 *
 * Only the border/glow flickers — the text and icon underneath stay
 * at full, constant opacity, both for legibility and so the effect
 * doesn't turn into a flashing-text distraction. The flicker also
 * turns off (staying steadily lit) under `prefers-reduced-motion`.
 *
 * Kept as its own component since it's used in two places (the
 * desktop and mobile variants of the same link in `Projects.tsx`).
 */
export default function NeonLinkButton({
  to,
  children,
  className = '',
}: PropsWithChildren<{ to: string; className?: string }>) {
  return (
    <Link
      to={to}
      className={`relative inline-flex items-center gap-1.5 rounded-full border-2 border-brand-500/30 px-4 py-2 font-semibold text-brand-300 transition-colors hover:text-brand-200 ${className}`}
    >
      <span
        className="pointer-events-none absolute inset-0 rounded-full border-2 border-brand-400 shadow-glow-sm animate-neon-flicker motion-reduce:animate-none"
        aria-hidden
      />
      <span className="relative inline-flex items-center gap-1.5">{children}</span>
    </Link>
  )
}
