import { profile } from '../../data/content'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-border-c py-10">
      <div className="mx-auto flex max-w-content flex-col items-center gap-3 px-6 text-center md:flex-row md:justify-between md:px-10 md:text-left">
        <p className="font-mono text-xs text-text-tertiary">
          © {year} {profile.name}. Built from scratch — no template.
        </p>
        <p className="font-mono text-xs text-text-tertiary">
          Designed &amp; built with React, Tailwind CSS &amp; Framer Motion.
        </p>
      </div>
    </footer>
  )
}
