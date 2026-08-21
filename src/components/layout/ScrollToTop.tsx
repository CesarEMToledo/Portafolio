import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * React Router doesn't reset scroll position between route changes on
 * its own. This scrolls to the top on every navigation, except when
 * the URL carries a `#hash` (Home.tsx handles scrolling to that
 * section itself).
 *
 * Uses `useLayoutEffect` (fires synchronously before the browser
 * paints) rather than `useEffect`, so an in-app navigation — e.g.
 * "Ver más" on a project card — never has a chance to flash the old
 * scroll position before snapping to the top.
 *
 * This is only half of the fix for the page loading partway down
 * instead of at the very top on a fresh visit or reload — the other
 * two pieces are the inline script in `index.html` (turns off the
 * browser's own history scroll restoration as early as physically
 * possible, before this component even exists) and `overflow-anchor:
 * none` in `index.css` (stops the browser from nudging the scroll
 * position on its own to "compensate" for late layout changes, like
 * web fonts swapping in after the initial paint). All three target a
 * different mechanism that can move the scroll position without any
 * of our own code asking for it.
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useLayoutEffect(() => {
    if (hash) return
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname, hash])

  return null
}
