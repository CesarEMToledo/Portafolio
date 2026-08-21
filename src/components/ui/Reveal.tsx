import { motion } from 'framer-motion'
import type { PropsWithChildren, ElementType } from 'react'

interface RevealProps {
  /** Stagger index — each step adds a small extra delay, so a row of
   * cards fades in left-to-right / top-to-bottom instead of all at once. */
  index?: number
  /** Extra delay in seconds, on top of the index-based stagger. */
  delay?: number
  className?: string
  /** Render as a different element (e.g. "li", "ul") when needed. */
  as?: ElementType
  /** Distance (px) the content travels while fading in. */
  y?: number
}

/**
 * Scroll-triggered fade/slide-up wrapper used throughout the site to
 * bring sections and grid items in as they enter the viewport.
 * `once: true` means the animation only plays the first time an
 * element is scrolled into view (it doesn't replay on scroll-up),
 * and `margin` starts the animation a little before the element is
 * fully on screen so it doesn't feel late.
 *
 * Respects `prefers-reduced-motion` automatically — framer-motion's
 * `useReducedMotion` is honored globally via `MotionConfig` in
 * `src/main.tsx`, so this component needs no extra logic for that.
 */
export default function Reveal({
  children,
  index = 0,
  delay = 0,
  className = '',
  as = 'div',
  y = 24,
}: PropsWithChildren<RevealProps>) {
  const MotionTag = motion.create(as as ElementType)
  const totalDelay = delay + Math.min(index, 8) * 0.08

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      custom={{ delay: totalDelay }}
      variants={{
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, delay: totalDelay, ease: [0.22, 1, 0.36, 1] as const },
        },
      }}
    >
      {children}
    </MotionTag>
  )
}
