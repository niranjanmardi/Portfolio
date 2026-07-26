import { journey } from '../../data/content'
import Reveal from '../Layout/Reveal'
import SectionHeading from '../Layout/SectionHeading'

const categoryColor = {
  Education: 'text-text-secondary',
  Cybersecurity: 'text-accent',
  Frontend: 'text-text-secondary',
  AI: 'text-accent',
  Networking: 'text-text-secondary',
}

export default function Journey() {
  return (
    <section id="journey" className="border-t border-border-c py-28 md:py-36">
      <div className="mx-auto max-w-content px-6 md:px-10">
        <SectionHeading
          eyebrow="~/journey"
          title="Still early. Building in public, on purpose."
          description="I'm not going to pad this with a job history I don't have. Here's the actual sequence — what I've learned, built, and earned, in order."
        />

        <div className="relative mt-16 pl-8 md:pl-10">
          <div className="absolute left-[3px] top-2 h-[calc(100%-1rem)] w-px bg-border-c md:left-[5px]" />

          <ol className="space-y-10">
            {journey.map((item, i) => (
              <Reveal key={i} delay={(i % 4) * 0.06} as="li" className="relative">
                <span className="absolute -left-8 top-1.5 h-2 w-2 -translate-x-1/2 rounded-full bg-accent md:-left-10" />
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                  <span className="font-mono text-xs text-text-tertiary">{item.year}</span>
                  <span className={`font-mono text-[11px] tracking-wide ${categoryColor[item.category] || 'text-text-secondary'}`}>
                    {item.category.toUpperCase()}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-lg font-semibold">{item.title}</h3>
                <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-text-secondary">{item.detail}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
