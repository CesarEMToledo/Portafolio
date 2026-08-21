import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

interface ProgressBarProps {
  label: string
  value: number
}

/**
 * Labeled horizontal progress bar used in the "Habilidades" list. The
 * fill animates from 0 to its value the first time it scrolls into
 * view, instead of just appearing already full.
 */
export default function ProgressBar({ label, value }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, value))
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <div ref={ref}>
      <div className="flex items-center justify-between mb-1.5 text-sm lg:text-base">
        <span className="text-slate-200 font-medium">{label}</span>
        <span className="text-brand-300 font-semibold">{clamped}%</span>
      </div>
      <div
        className="h-2 lg:h-2.5 w-full rounded-full bg-white/5 overflow-hidden"
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
      >
        <motion.div
          className="h-full rounded-full bg-brand-gradient"
          initial={{ width: 0 }}
          animate={{ width: inView ? `${clamped}%` : 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] as const }}
        />
      </div>
    </div>
  )
}
