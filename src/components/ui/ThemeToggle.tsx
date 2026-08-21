import { HiOutlineMoon, HiOutlineSun } from 'react-icons/hi2'

interface ThemeToggleProps {
  theme: 'dark' | 'light'
  onToggle: () => void
}

/** Sun/moon switch mirroring the toggle in the top-right of the original design. */
export default function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
      aria-pressed={!isDark}
      className="relative inline-flex h-9 w-16 items-center rounded-full border border-white/10 bg-white/5 transition-colors hover:bg-white/10"
    >
      <span
        className={`absolute left-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-brand-gradient shadow-glow-sm transition-transform duration-300 ${
          isDark ? 'translate-x-0' : 'translate-x-7'
        }`}
      >
        {isDark ? (
          <HiOutlineMoon className="h-4 w-4 text-white" aria-hidden />
        ) : (
          <HiOutlineSun className="h-4 w-4 text-white" aria-hidden />
        )}
      </span>
    </button>
  )
}
