import type { PropsWithChildren } from 'react'

/** Generic elevated card shell reused by services, certificates, timeline, etc. */
export default function Card({
  children,
  className = '',
  as: As = 'div',
}: PropsWithChildren<{ className?: string; as?: keyof React.JSX.IntrinsicElements }>) {
  return (
    <As
      className={`surface-card p-5 sm:p-6 lg:p-7 xl:p-8 transition-all duration-300 hover:border-brand-500/40 hover:-translate-y-1 hover:shadow-glow-sm ${className}`}
    >
      {children}
    </As>
  )
}
