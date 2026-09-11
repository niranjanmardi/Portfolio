import { motion } from 'framer-motion'
import { HiArrowDownTray, HiArrowUpRight } from 'react-icons/hi2'
import { profile, education } from '../../data/content'
import Reveal from '../Layout/Reveal'
import SectionHeading from '../Layout/SectionHeading'

export default function Resume() {
  return (
    <section id="resume" className="border-t border-border-c py-28 md:py-36">
      <div className="mx-auto max-w-content px-6 md:px-10">
        <SectionHeading
          eyebrow="~/resume"
          title="A security-first builder in progress."
          description="A concise view of the work, tools, and direction behind the portfolio. Download the full resume for the complete story."
        />

        <div className="resume-panel mt-14 grid gap-10 p-6 md:grid-cols-[0.9fr_1.1fr] md:p-10">
          <div className="flex flex-col justify-between gap-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">Current focus</p>
              <h3 className="mt-4 max-w-md font-display text-3xl font-semibold leading-tight text-text md:text-4xl">
                Building safer systems from the interface to the endpoint.
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={profile.resumeUrl} download className="inline-flex items-center gap-2 rounded-full bg-text px-5 py-3 font-mono text-xs font-medium text-bg transition-transform duration-300 hover:-translate-y-1">
                <HiArrowDownTray size={15} /> Download resume
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border-c px-5 py-3 font-mono text-xs text-text transition-colors duration-300 hover:border-accent hover:text-accent">
                LinkedIn <HiArrowUpRight size={15} />
              </a>
            </div>
          </div>

          <div className="grid gap-4">
            {profile.resumeHighlights.map((highlight, index) => (
              <Reveal key={highlight} delay={index * 0.08}>
                <motion.div whileHover={{ x: 6 }} className="resume-row flex gap-4 p-4">
                  <span className="font-mono text-xs text-accent">0{index + 1}</span>
                  <p className="text-sm leading-relaxed text-text-secondary">{highlight}</p>
                </motion.div>
              </Reveal>
            ))}
            <div className="mt-2 flex flex-wrap items-center justify-between gap-4 border-t border-border-c pt-5 font-mono text-xs text-text-tertiary">
              <span>{education.degree}</span>
              <span>{education.graduation}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
