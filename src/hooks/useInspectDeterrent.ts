import { useEffect } from 'react'

/**
 * Blocks the right-click context menu and the common keyboard
 * shortcuts for opening DevTools (F12, Ctrl/Cmd+Shift+I/J/C,
 * Ctrl/Cmd+U) while `enabled` is true. Wired up in `Layout.tsx` via
 * `featureFlags.discourageInspect` in `src/data/siteConfig.ts`, so it
 * can be switched off with a one-line change there if it ever gets in
 * someone's way.
 *
 * Read this before relying on it: it is a COSMETIC DETERRENT ONLY,
 * not real protection, and it cannot be made into real protection —
 * this is a fundamental limit of how the web works, not a gap in this
 * implementation. A browser has to download this site's full HTML,
 * CSS and JavaScript to render it at all, so that code is already on
 * every visitor's machine the moment the page loads, in a form their
 * browser can read and run. Anyone who actually wants to read it can:
 *
 *   - Open DevTools from the browser's own menu (⋮ / hamburger menu →
 *     More tools → Developer tools) instead of a keyboard shortcut —
 *     this hook can't see or block that.
 *   - Type `view-source:` before the URL, which this hook has no way
 *     to intercept.
 *   - Run `curl`/`wget` against the site, or open DevTools on a
 *     *different* browser/device pointed at the same URL.
 *   - Just disable JavaScript for the page, which turns this hook off
 *     along with the rest of the site's interactivity.
 *
 * What this genuinely does: it stops someone from casually
 * right-clicking → "Ver código fuente" or bumping F12 out of habit.
 * That's it — a mild speed bump for the curious, not a lock for
 * anyone who actually wants in. Real protection for things that
 * matter (API keys, private data, business logic) has to live on a
 * server you control, never in code shipped to the browser — see the
 * "Seguridad" section in `README.md` for what this site does instead
 * (security headers, a Content-Security-Policy, no source maps in
 * production) that actually holds up.
 */
export function useInspectDeterrent(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return

    const blockContextMenu = (event: MouseEvent) => {
      event.preventDefault()
    }

    const blockDevToolsShortcut = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase()
      const isDevToolsCombo =
        key === 'f12' ||
        ((event.ctrlKey || event.metaKey) && event.shiftKey && ['i', 'j', 'c'].includes(key)) ||
        ((event.ctrlKey || event.metaKey) && key === 'u')

      if (isDevToolsCombo) event.preventDefault()
    }

    document.addEventListener('contextmenu', blockContextMenu)
    document.addEventListener('keydown', blockDevToolsShortcut)

    return () => {
      document.removeEventListener('contextmenu', blockContextMenu)
      document.removeEventListener('keydown', blockDevToolsShortcut)
    }
  }, [enabled])
}
