import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiExternalLink } from 'react-icons/fi'

export default function ProjectCard({ project, index }) {
  const ref = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const onMouseMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: py * -4, y: px * 4 })
  }

  const reset = () => setTilt({ x: 0, y: 0 })

  const statusStyles =
    project.status === 'In development'
      ? 'border-accent/40 text-accent'
      : 'border-border-c text-text-secondary'

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={reset}
      style={{ transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
      className="card group flex h-full flex-col p-6 transition-[border-color,transform] duration-200 hover:border-accent/50"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="font-mono text-xs text-text-tertiary">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className={`rounded-full border px-2.5 py-1 font-mono text-[10px] tracking-wide ${statusStyles}`}>
          {project.status}
        </span>
      </div>

      <h3 className="mt-5 font-display text-lg font-semibold leading-snug">{project.title}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-text-secondary">{project.description}</p>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.tech.map((t) => (
          <span key={t} className="rounded-md bg-bg-elevated px-2 py-1 font-mono text-[10.5px] text-text-secondary">
            {t}
          </span>
        ))}
      </div>

      <div className="mt-6 flex items-center gap-4 border-t border-border-c pt-4">
        {project.links.github ? (
          <a
            href={project.links.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 font-mono text-xs text-text-secondary transition-colors hover:text-accent"
          >
            <FiGithub size={14} /> Code
          </a>
        ) : (
          <span className="flex items-center gap-1.5 font-mono text-xs text-text-tertiary">
            <FiGithub size={14} /> Private repo
          </span>
        )}
        {project.links.demo ? (
          <a
            href={project.links.demo}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 font-mono text-xs text-text-secondary transition-colors hover:text-accent"
          >
            <FiExternalLink size={14} /> Live demo
          </a>
        ) : (
          <span className="font-mono text-xs text-text-tertiary">No live demo yet</span>
        )}
      </div>
    </motion.article>
  )
}
