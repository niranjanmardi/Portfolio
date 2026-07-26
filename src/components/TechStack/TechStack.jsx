import { techStack } from '../../data/content'

export default function TechStack() {
  const loop = [...techStack, ...techStack]

  return (
    <div className="border-t border-border-c py-8">
      <div className="group relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex shrink-0 animate-[marquee_28s_linear_infinite] items-center gap-10 pr-10 group-hover:[animation-play-state:paused]">
          {loop.map((tech, i) => (
            <span key={i} className="flex items-center gap-3 whitespace-nowrap">
              <span className="font-mono text-sm text-text-tertiary">{tech}</span>
              <span className="h-1 w-1 rounded-full bg-border-c" />
            </span>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  )
}
