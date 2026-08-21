import { useEffect, useState } from 'react'

type Theme = 'dark' | 'light'

const STORAGE_KEY = 'cemt-theme'

/**
 * Small dark/light theme hook. Persists the choice in-memory for the
 * session and toggles the `light` class on <html> (Tailwind's
 * `darkMode: 'class'` treats the *absence* of that class as dark,
 * matching the site's dark-by-default design).
 *
 * Note: per Anthropic artifact guidelines this intentionally avoids
 * localStorage; the preference simply resets on full page reload.
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>('dark')

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'light') {
      root.classList.add('light')
    } else {
      root.classList.remove('light')
    }
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))

  return { theme, toggleTheme }
}

// STORAGE_KEY kept for future extension (e.g. syncing with a backend
// profile setting) — intentionally unused for now.
void STORAGE_KEY
