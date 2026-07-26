import { HiOutlineAcademicCap } from 'react-icons/hi2'
import { education } from '../../data/content'
import Reveal from '../Layout/Reveal'

export default function Education() {
  return (
    <section id="education" className="border-t border-border-c py-20">
      <div className="mx-auto max-w-content px-6 md:px-10">
        <Reveal>
          <div className="card flex flex-col gap-5 p-7 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border-c text-accent">
                <HiOutlineAcademicCap size={20} />
              </div>
              <div>
                <p className="eyebrow mb-2">~/education</p>
                <h3 className="font-display text-lg font-semibold">{education.degree}</h3>
                <p className="mt-1 text-sm text-text-secondary">{education.institution}</p>
              </div>
            </div>
            <span className="shrink-0 rounded-full border border-border-c px-4 py-2 font-mono text-xs text-text-secondary">
              {education.graduation}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
