import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { milestones } from '../../data/content'

function Counter({ value, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    let frame
    const duration = 900
    const start = performance.now()
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(eased * value))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, value])

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  )
}

export default function Milestones() {
  return (
    <div className="border-t border-border-c py-20">
      <div className="mx-auto max-w-content px-6 md:px-10">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {milestones.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="font-display text-4xl font-semibold text-text md:text-5xl">
                {m.isText ? m.value : <Counter value={m.value} suffix={m.suffix} />}
              </p>
              <p className="mt-2 font-mono text-xs text-text-tertiary">{m.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
