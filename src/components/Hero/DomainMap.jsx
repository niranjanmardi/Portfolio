import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { domains, profile } from '../../data/content'

/**
 * The site's signature element: three domains — Security, AI/ML, Frontend —
 * rendered as overlapping circles with Niranjan's initials sitting exactly
 * in the shared intersection. This is a literal diagram of the positioning
 * claim in the brief ("knows design, frontend, and cybersecurity"), not a
 * decorative gradient blob.
 */
export default function DomainMap() {
  const containerRef = useRef(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)

  const springConfig = { stiffness: 60, damping: 20, mass: 0.6 }
  const sx = useSpring(mx, springConfig)
  const sy = useSpring(my, springConfig)

  const rotate = useTransform(sx, [-1, 1], [-2.5, 2.5])
  const shiftX = useTransform(sx, [-1, 1], [-8, 8])
  const shiftY = useTransform(sy, [-1, 1], [-6, 6])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const onMove = (e) => {
      const rect = el.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width
      const y = (e.clientY - rect.top) / rect.height
      mx.set(x * 2 - 1)
      my.set(y * 2 - 1)
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [mx, my])

  // Three circles arranged as a Venn diagram
  const circles = [
    { cx: 230, cy: 190, r: 128 },
    { cx: 330, cy: 190, r: 128 },
    { cx: 280, cy: 275, r: 128 },
  ]

  const labelPos = [
    { x: 128, y: 90, anchor: 'start' },
    { x: 432, y: 90, anchor: 'end' },
    { x: 280, y: 418, anchor: 'middle' },
  ]

  return (
    <motion.div
      ref={containerRef}
      style={{ rotate, x: shiftX, y: shiftY }}
      className="relative mx-auto aspect-square w-full max-w-[440px] select-none"
      aria-hidden="true"
    >
      <svg viewBox="0 0 560 460" className="h-full w-full overflow-visible">
        <defs>
          <radialGradient id="dm-fade" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="rgb(var(--accent))" stopOpacity="0.16" />
            <stop offset="100%" stopColor="rgb(var(--accent))" stopOpacity="0" />
          </radialGradient>
        </defs>

        {circles.map((c, i) => (
          <motion.circle
            key={i}
            cx={c.cx}
            cy={c.cy}
            r={c.r}
            fill="url(#dm-fade)"
            stroke="rgb(var(--accent))"
            strokeOpacity={0.55}
            strokeWidth={1.1}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
          />
        ))}

        {domains.map((d, i) => (
          <text
            key={d.key}
            x={labelPos[i].x}
            y={labelPos[i].y}
            textAnchor={labelPos[i].anchor}
            className="font-mono"
            fontSize="13"
            letterSpacing="0.08em"
            fill="rgb(var(--text-secondary))"
          >
            {d.label.toUpperCase()}
          </text>
        ))}

        <text
          x="280"
          y="248"
          textAnchor="middle"
          className="font-display"
          fontSize="30"
          fontWeight="600"
          fill="rgb(var(--text))"
        >
          {profile.initials}
        </text>
        <text
          x="280"
          y="270"
          textAnchor="middle"
          className="font-mono"
          fontSize="10.5"
          letterSpacing="0.1em"
          fill="rgb(var(--accent))"
        >
          INTERSECTION
        </text>
      </svg>
    </motion.div>
  )
}
