import { nav } from '../../data/content'
import { useActiveSection } from '../../hooks/useActiveSection'

export default function SideDots() {
  const ids = nav.map((n) => n.id)
  const active = useActiveSection(ids)

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav
      aria-label="Section navigation"
      className="fixed left-8 top-1/2 z-40 hidden -translate-y-1/2 lg:block"
    >
      <ul className="flex flex-col items-start gap-4">
        {nav.map((item) => {
          const isActive = active === item.id
          return (
            <li key={item.id} className="group relative flex items-center">
              <button
                onClick={() => scrollTo(item.id)}
                aria-label={item.label}
                aria-current={isActive}
                className="flex items-center gap-3 py-1"
              >
                <span
                  className="block h-[6px] w-[6px] rounded-full border transition-all duration-300"
                  style={{
                    borderColor: isActive ? 'rgb(var(--accent))' : 'rgb(var(--text-tertiary))',
                    backgroundColor: isActive ? 'rgb(var(--accent))' : 'transparent',
                    transform: isActive ? 'scale(1.6)' : 'scale(1)',
                  }}
                />
                <span
                  className={`font-mono text-xs tracking-wide transition-all duration-300 ${
                    isActive
                      ? 'translate-x-0 text-accent opacity-100'
                      : '-translate-x-1 text-text-tertiary opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
