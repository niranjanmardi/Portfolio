import { FiGithub } from 'react-icons/fi'
import { profile } from '../../data/content'
import Reveal from '../Layout/Reveal'
import SectionHeading from '../Layout/SectionHeading'

const githubUsername = profile.github.split('/').filter(Boolean).pop()

export default function GithubSection() {
  return (
    <section id="github" className="border-t border-border-c py-28 md:py-36">
      <div className="mx-auto max-w-content px-6 md:px-10">
        <SectionHeading eyebrow="~/github" title="Shipping, in public" />

        <Reveal delay={0.1}>
          <div className="card mt-12 overflow-x-auto p-6 md:p-8">
            <div className="mb-6 flex items-center justify-between">
              <span className="font-mono text-xs text-text-tertiary">
                contribution activity — @{githubUsername}
              </span>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 font-mono text-xs text-text-secondary transition-colors hover:text-accent"
              >
                <FiGithub size={14} /> View profile
              </a>
            </div>
            <img
              src={`https://ghchart.rshah.org/5B7CFA/${githubUsername}`}
              alt={`GitHub contribution graph for ${githubUsername}`}
              className="min-w-[640px] w-full opacity-90"
              loading="lazy"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
