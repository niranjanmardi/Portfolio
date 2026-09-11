import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { HiOutlineArrowDown, HiOutlineEnvelope } from 'react-icons/hi2'
import { FiGithub, FiLinkedin } from 'react-icons/fi'
import { profile } from '../../data/content'
import { useTypewriter } from '../../hooks/useTypewriter'

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] },
  }),
}

export default function Hero() {
  const typed = useTypewriter(profile.roles)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  useEffect(() => {
    const onMove = (event) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 2
      const y = (event.clientY / window.innerHeight - 0.5) * 2
      setTilt({ x: y * -5, y: x * 7 })
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  return (
    <section id="hero" className="hero-3d relative flex min-h-[100svh] items-center overflow-hidden pt-28">
      <div className="grid-veil pointer-events-none absolute inset-0" />
      <div className="hero-scanline pointer-events-none absolute inset-x-0 top-1/2" />

      <div className="relative z-10 mx-auto grid w-full max-w-content grid-cols-1 items-center gap-12 px-6 md:px-10 lg:grid-cols-[1fr_0.85fr] lg:gap-6">
        <div>
          <motion.p initial="hidden" animate="show" custom={0} variants={fadeUp} className="eyebrow mb-6">
            $ whoami / online
          </motion.p>
          <motion.h1 initial="hidden" animate="show" custom={1} variants={fadeUp} className="hero-title font-display text-[15vw] font-semibold leading-[0.86] tracking-[-0.07em] sm:text-7xl md:text-8xl lg:text-[8.5rem]">
            Niranjan<span className="text-accent">.</span>
          </motion.h1>
          <motion.div initial="hidden" animate="show" custom={2} variants={fadeUp} className="mt-7 flex h-8 items-center font-mono text-base text-accent md:text-lg">
            <span>{typed}</span><span className="ml-1 inline-block h-[1.1em] w-[2px] animate-pulse bg-accent" />
          </motion.div>
          <motion.p initial="hidden" animate="show" custom={3} variants={fadeUp} className="mt-6 max-w-xl text-base leading-relaxed text-text-secondary md:text-lg">
            {profile.tagline} B.E. Computer Science &amp; Engineering (Cyber Security) student specializing in VAPT, ethical hacking, and AI/ML security.
          </motion.p>
          <motion.div initial="hidden" animate="show" custom={4} variants={fadeUp} className="mt-9 flex flex-wrap items-center gap-4">
            <a href={profile.resumeUrl} download className="rounded-full bg-text px-6 py-3 font-mono text-xs font-medium text-bg transition-transform hover:scale-[1.03]">Download resume</a>
            <button onClick={() => scrollTo('contact')} className="rounded-full border border-border-c px-6 py-3 font-mono text-xs text-text transition-colors hover:border-accent hover:text-accent">Contact me</button>
            <button onClick={() => scrollTo('projects')} className="font-mono text-xs text-text-secondary underline decoration-border-c underline-offset-4 transition-colors hover:text-accent">View projects →</button>
          </motion.div>
          <motion.div initial="hidden" animate="show" custom={5} variants={fadeUp} className="mt-12 flex items-center gap-5">
            <SocialLink href={profile.github} label="GitHub"><FiGithub size={17} /></SocialLink>
            <SocialLink href={profile.linkedin} label="LinkedIn"><FiLinkedin size={17} /></SocialLink>
            <SocialLink href={`mailto:${profile.email}`} label="Email"><HiOutlineEnvelope size={17} /></SocialLink>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.88 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }} className="hero-visual" style={{ '--tilt-x': `${tilt.x}deg`, '--tilt-y': `${tilt.y}deg` }} aria-label="Interactive 3D security core visualization with Niranjan portrait">
          <div className="portrait-frame">
            <img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Image%202026-07-26%20at%2011.30.23%20AM-XtS36cl2Nqfe1hglea0QykFq3t5Fjg.jpeg" alt="Illustrated portrait of Niranjan in a navy suit" />
            <div className="portrait-overlay" />
            <span className="portrait-tag">IDENTITY / VERIFIED</span>
          </div>
          <div className="core-shadow" />
          <div className="core-scene">
            <div className="orbit orbit-one"><span /></div>
            <div className="orbit orbit-two"><span /></div>
            <div className="orbit orbit-three"><span /></div>
            <div className="core-cage"><div className="core-face core-face-a" /><div className="core-face core-face-b" /><div className="core-face core-face-c" /><div className="core-face core-face-d" /></div>
            <div className="core-center"><span>NV</span><small>SECURE<br />BY DESIGN</small></div>
          </div>
          <div className="visual-label visual-label-top">AI / ML SECURITY <span>01</span></div>
          <div className="visual-label visual-label-bottom">COIMBATORE, IN <span className="status-dot" /> ONLINE</div>
        </motion.div>
      </div>

      <motion.button onClick={() => scrollTo('about')} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.8 }} aria-label="Scroll to about section" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-text-tertiary md:flex">
        <span className="font-mono text-[11px] tracking-widest">SCROLL</span><motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity }}><HiOutlineArrowDown size={14} /></motion.span>
      </motion.button>
    </section>
  )
}

function SocialLink({ href, label, children }) {
  return <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" aria-label={label} className="flex h-10 w-10 items-center justify-center rounded-full border border-border-c text-text-secondary transition-colors hover:border-accent hover:text-accent">{children}</a>
}

