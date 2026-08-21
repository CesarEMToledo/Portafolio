import type { PropsWithChildren } from 'react'

/** Small pill used for tech tags and project category labels. */
export default function Badge({
  children,
  tone = 'default',
}: PropsWithChildren<{ tone?: 'default' | 'brand' }>) {
  const toneClasses =
    tone === 'brand'
      ? 'bg-brand-500/15 text-brand-200 border-brand-500/30'
      : 'bg-white/5 text-slate-300 border-white/10'

  return (
    <span
      className={`inline-flex items-center rounded-md border px-2.5 py-1 lg:px-3 lg:py-1.5 text-xs lg:text-sm font-medium ${toneClasses}`}
    >
      {children}
    </span>
  )
}
