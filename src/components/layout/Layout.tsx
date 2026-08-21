import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import ScrollToTop from './ScrollToTop'
import KofiButton from '../ui/KofiButton'
import { useTheme } from '../../hooks/useTheme'
import { useInspectDeterrent } from '../../hooks/useInspectDeterrent'
import { featureFlags } from '../../data/siteConfig'

/**
 * Site-wide shell: navbar + page content (via `<Outlet />`) + footer.
 * Every route (home, project list, project detail) renders inside
 * this so the nav and the closing contact/footer block, and the
 * floating Ko-fi button, stay consistent across the whole site.
 *
 * Also wires up `useInspectDeterrent` — see that file for exactly
 * what it does and (importantly) doesn't protect against — gated
 * behind `featureFlags.discourageInspect` so it's a one-line change
 * in `src/data/siteConfig.ts` to turn off.
 */
export default function Layout() {
  const { theme, toggleTheme } = useTheme()
  useInspectDeterrent(featureFlags.discourageInspect)

  return (
    <div className="min-h-screen bg-surface transition-colors duration-300">
      <ScrollToTop />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Outlet />
      </main>
      <Footer />
      <KofiButton />
    </div>
  )
}
