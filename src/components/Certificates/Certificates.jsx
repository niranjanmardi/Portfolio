import { HiOutlineDocumentCheck, HiOutlinePlus } from 'react-icons/hi2'
import { certificateCategories } from '../../data/content'
import Reveal from '../Layout/Reveal'
import SectionHeading from '../Layout/SectionHeading'

export default function Certificates() {
  return (
    <section id="certificates" className="border-t border-border-c py-28 md:py-36">
      <div className="mx-auto max-w-content px-6 md:px-10">
        <SectionHeading
          eyebrow="~/certificates"
          title="Certificates & recognitions"
          description="Organized by category so new certificates slot in without restructuring the page."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certificateCategories.map((cat, i) => (
            <Reveal key={cat.title} delay={(i % 3) * 0.06}>
              <div className="card flex h-full flex-col justify-between p-6 transition-colors hover:border-accent/40">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border-c text-accent">
                  <HiOutlineDocumentCheck size={18} />
                </div>
                <div className="mt-6">
                  <h3 className="font-display text-base font-semibold">{cat.title}</h3>
                  <p className="mt-1 font-mono text-xs text-text-tertiary">Awaiting upload</p>
                </div>
              </div>
            </Reveal>
          ))}

          <Reveal delay={certificateCategories.length * 0.06}>
            <button
              type="button"
              className="flex h-full min-h-[168px] w-full flex-col items-center justify-center gap-3 rounded-[14px] border border-dashed border-border-c p-6 text-text-tertiary transition-colors hover:border-accent hover:text-accent"
            >
              <HiOutlinePlus size={20} />
              <span className="font-mono text-xs">Add category</span>
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
