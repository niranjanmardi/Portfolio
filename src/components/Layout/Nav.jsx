import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { HiOutlineXMark, HiBars3 } from 'react-icons/hi2'
import { nav, profile } from '../../data/content'
import ThemeToggle from './ThemeToggle'

export default function Nav({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false)

  const scrollTo = (id) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-content items-center justify-between px-6 py-5 md:px-10">
        <button
          onClick={() => scrollTo('hero')}
          className="font-display text-sm font-semibold tracking-tight"
          aria-label="Go to top"
        >
          {profile.initials}
          <span className="text-accent">.</span>
        </button>

        <nav className="hidden items-center gap-8 rounded-full border border-border-c bg-bg-elevated/60 px-6 py-2.5 backdrop-blur-md md:flex">
          {nav.slice(1).map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="font-mono text-xs text-text-secondary transition-colors hover:text-text"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <ThemeToggle theme={theme} toggle={toggleTheme} />
          <a
            href={profile.resumeUrl}
            download
            className="rounded-full border border-border-c px-4 py-2 font-mono text-xs text-text transition-colors hover:border-accent hover:text-accent"
          >
            Resume
          </a>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle theme={theme} toggle={toggleTheme} />
          <button
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border-c"
          >
            <HiBars3 size={18} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-bg md:hidden"
          >
            <div className="flex items-center justify-between px-6 py-5">
              <span className="font-display text-sm font-semibold">{profile.initials}.</span>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border-c"
              >
                <HiOutlineXMark size={18} />
              </button>
            </div>
            <motion.nav
              initial="closed"
              animate="open"
              variants={{ open: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } } }}
              className="flex flex-col gap-2 px-6 py-8"
            >
              {nav.map((item, i) => (
                <motion.button
                  key={item.id}
                  variants={{
                    closed: { opacity: 0, y: 12 },
                    open: { opacity: 1, y: 0 },
                  }}
                  onClick={() => scrollTo(item.id)}
                  className="py-3 text-left font-display text-2xl text-text"
                >
                  <span className="mr-3 font-mono text-sm text-text-tertiary">
                    {String(i).padStart(2, '0')}
                  </span>
                  {item.label}
                </motion.button>
              ))}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
