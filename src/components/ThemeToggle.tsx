import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../lib/theme'

/* Shared light/dark switch rendered in the sticky header and the mobile
   drawer. Both read one ThemeProvider, so their state can never conflict. */
export function ThemeToggle({
  showLabel = false,
  className = '',
}: {
  showLabel?: boolean
  className?: string
}) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'
  const nextLabel = `Switch to ${isDark ? 'light' : 'dark'} mode`

  return (
    <button
      type="button"
      className={`theme-toggle${showLabel ? ' theme-toggle--labeled' : ''}${className ? ` ${className}` : ''}`}
      onClick={toggleTheme}
      aria-label={nextLabel}
      title={nextLabel}
    >
      <span className="theme-toggle__icon" aria-hidden="true">
        <Sun size={18} strokeWidth={1.8} className="theme-toggle__sun" />
        <Moon size={18} strokeWidth={1.8} className="theme-toggle__moon" />
      </span>
      {showLabel && <span className="theme-toggle__label">{isDark ? 'Dark' : 'Light'} mode</span>}
    </button>
  )
}
