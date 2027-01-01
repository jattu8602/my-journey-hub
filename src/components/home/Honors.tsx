import { honors } from "@/data/portfolio"
import { SectionHeader } from "./SectionHeader"
import { accentBorder, accentText, accentVar, trackSpot } from "./lib"

export function Honors() {
  return (
    <section id="honors" className="scroll-mt-24 max-w-7xl mx-auto px-6 md:px-10 py-14 md:py-20">
      <SectionHeader index="04" title="Battle record" jp="戦績">
        Hackathons are where I stress-test how fast I can go from idea to working product.
      </SectionHeader>

      <ol className="rounded-3xl border border-border bg-card divide-y divide-border overflow-hidden">
        {honors.map((h, i) => (
          <li
            key={h.title}
            onPointerMove={trackSpot}
            className="spot group reveal flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-7 px-5 md:px-8 py-5 md:py-6"
            style={{ "--spot": accentVar[h.accent], "--reveal-delay": `${i * 70}ms` } as React.CSSProperties}
          >
            <span className={`shrink-0 w-36 text-center rounded-lg border-2 ${accentBorder[h.accent]} ${accentText[h.accent]} bg-background font-wide font-black uppercase text-sm py-2.5 -rotate-3 transition-transform duration-300 group-hover:rotate-0 group-hover:scale-105`}>
              {h.rank}
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="font-body font-bold text-lg leading-snug">{h.title}</h3>
              <p className="mt-0.5 text-muted-foreground">{h.detail}</p>
            </div>
            <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">{h.field}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}
