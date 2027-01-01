import type { ReactNode } from "react"
import { SplitText } from "./motion/SplitText"

export function SectionHeader({ index, title, jp, children }: { index: string; title: string; jp: string; children?: ReactNode }) {
  return (
    <div className="reveal relative mb-10 md:mb-14">
      <span className="section-ghost font-jp" data-parallax="-0.14" aria-hidden="true">{jp}</span>
      <div className="flex items-center gap-4">
        <span className="font-wide text-sm font-black text-ink bg-accent px-3 py-1.5 -skew-x-12">
          <span className="inline-block skew-x-12">{index}</span>
        </span>
        <span className="font-jp text-base text-muted-foreground" aria-hidden="true">{jp}</span>
        <span className="h-px flex-1 bg-border" />
        <span className="hidden sm:flex items-center gap-1 h-6" aria-hidden="true">
          {Array.from({ length: 9 }, (_, i) => (
            <span key={i} className={`eq-bar w-1 h-6 rounded-full ${i % 3 === 0 ? "bg-accent" : "bg-muted-foreground/40"}`} style={{ animationDelay: `-${i * 0.17}s` }} />
          ))}
        </span>
      </div>
      <h2 className="font-wide font-black uppercase tracking-tight text-3xl sm:text-5xl md:text-6xl mt-5 leading-[1.05]"><SplitText text={title} delay={120} /></h2>
      {children && <p className="mt-4 max-w-2xl text-muted-foreground text-base md:text-lg leading-relaxed">{children}</p>}
    </div>
  )
}
