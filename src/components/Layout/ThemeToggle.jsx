import { HiOutlineMoon, HiOutlineSun } from 'react-icons/hi2'

export default function ThemeToggle({ theme, toggle }) {
  const isDark = theme === 'dark'
  return (
    <button
      onClick={toggle}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-border-c text-text-secondary transition-colors hover:border-accent hover:text-accent"
    >
      {isDark ? <HiOutlineSun size={16} /> : <HiOutlineMoon size={16} />}
    </button>
  )
}
