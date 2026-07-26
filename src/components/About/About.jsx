import { profile } from '../../data/content'
import Reveal from '../Layout/Reveal'
import SectionHeading from '../Layout/SectionHeading'

export default function About() {
  return (
    <section id="about" className="border-t border-border-c py-28 md:py-36">
      <div className="mx-auto max-w-content px-6 md:px-10">
        <SectionHeading
          eyebrow="~/about"
          title="Working across two disciplines that are more alike than they look."
        />

        <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <Reveal delay={0.1}>
            <div className="card relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden lg:mx-0">
              {/* Replace src below with the user's own photo, e.g. /profile.jpg placed in /public */}
              <div className="flex h-full w-full items-center justify-center bg-bg-elevated">
                <span className="font-display text-6xl font-semibold text-text-tertiary">
                  {profile.initials}
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-border-c bg-bg-card/90 px-4 py-3 backdrop-blur-sm">
                <span className="font-mono text-[11px] text-text-secondary">{profile.location}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              </div>
            </div>
          </Reveal>

          <div>
            {profile.about.map((para, i) => (
              <Reveal key={i} delay={0.1 + i * 0.08}>
                <p className="mb-5 text-base leading-relaxed text-text-secondary md:text-[1.05rem]">
                  {para}
                </p>
              </Reveal>
            ))}

            <Reveal delay={0.3}>
              <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border-c bg-border-c sm:grid-cols-2">
                {profile.values.map((v) => (
                  <div key={v.label} className="bg-bg-card p-5">
                    <p className="font-display text-sm font-semibold text-text">{v.label}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">{v.detail}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
