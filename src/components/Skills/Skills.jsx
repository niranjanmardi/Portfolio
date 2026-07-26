import {
  HiOutlineShieldCheck,
  HiOutlineCommandLine,
  HiOutlineCodeBracket,
  HiOutlineSquares2X2,
  HiOutlineCpuChip,
  HiOutlineSignal,
  HiOutlineCube,
  HiOutlineFolder,
} from 'react-icons/hi2'
import { skillGroups } from '../../data/content'
import Reveal from '../Layout/Reveal'
import SectionHeading from '../Layout/SectionHeading'

const icons = {
  security: HiOutlineShieldCheck,
  tools: HiOutlineCommandLine,
  programming: HiOutlineCodeBracket,
  frontend: HiOutlineSquares2X2,
  ai: HiOutlineCpuChip,
  networking: HiOutlineSignal,
  hardware: HiOutlineCube,
  tooling: HiOutlineFolder,
}

export default function Skills() {
  return (
    <section id="skills" className="border-t border-border-c py-28 md:py-36">
      <div className="mx-auto max-w-content px-6 md:px-10">
        <SectionHeading
          eyebrow="~/skills"
          title="A practical toolkit, built for both sides of the fence."
          description="Grouped by the domain they serve — security tradecraft, the tools that run it, and the frontend stack I use to ship interfaces around it."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, i) => {
            const Icon = icons[group.id] || HiOutlineFolder
            return (
              <Reveal key={group.id} delay={(i % 4) * 0.06}>
                <div className="card group h-full p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border-c text-accent transition-colors group-hover:border-accent">
                    <Icon size={18} />
                  </div>
                  <h3 className="mt-5 font-display text-base font-semibold">{group.title}</h3>
                  <p className="mt-1 text-xs text-text-tertiary">{group.blurb}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {group.skills.map((s) => (
                      <li
                        key={s}
                        className="rounded-md border border-border-c px-2.5 py-1 font-mono text-[11px] text-text-secondary"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
