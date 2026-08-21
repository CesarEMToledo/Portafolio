/**
 * Shown briefly while a lazy-loaded route's code is still downloading
 * — see the `React.lazy`/`Suspense` setup in `App.tsx`. Every route
 * except `Home` (the most common landing point, so it loads eagerly
 * with no flash) is code-split into its own chunk, fetched only when
 * someone actually navigates there. On a fast connection this
 * usually flashes for well under a second; it exists mainly for
 * slower connections and to avoid a jarring blank page in between.
 */
export default function RouteLoadingFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center py-24">
      <div
        className="h-10 w-10 animate-spin rounded-full border-2 border-white/10 border-t-brand-400"
        role="status"
        aria-label="Cargando"
      />
    </div>
  )
}
