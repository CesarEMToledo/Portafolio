import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion, animate } from 'framer-motion'

interface AnimatedCounterProps {
  /** Raw value to display, e.g. "3+", "15+", "100%", "∞". The number
   * inside is what gets animated; any surrounding characters (the
   * "+", "%", "∞") are preserved as-is around it. */
  value: string
  className?: string
}

/**
 * Counts up from 0 to the numeric part of `value` once it scrolls
 * into view (e.g. the "3+ Años de experiencia" stat). Values with no
 * digits (like "∞") just render as-is — nothing to animate there.
 */
export default function AnimatedCounter({ value, className = '' }: AnimatedCounterProps) {
  const match = value.match(/^(\d+)(.*)$/)
  const ref = useRef<HTMLParagraphElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const prefersReducedMotion = useReducedMotion()
  const [display, setDisplay] = useState(match ? '0' + match[2] : value)

  useEffect(() => {
    if (!match || !inView) return
    if (prefersReducedMotion) {
      setDisplay(value)
      return
    }
    const target = Number(match[1])
    const suffix = match[2]
    const controls = animate(0, target, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1] as const,
      onUpdate: (v) => setDisplay(`${Math.round(v)}${suffix}`),
    })
    return () => controls.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView])

  return (
    <p ref={ref} className={className}>
      {display}
    </p>
  )
}
