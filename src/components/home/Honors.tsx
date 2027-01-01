import { honors } from "@/data/portfolio"
import { SectionHeader } from "./SectionHeader"
import { accentText, accentVar, trackSpot } from "./lib"

/**
 * Battle record. On desktop the section pins and the cards travel sideways as you scroll
 * (driven by scrollFx through data-pin-x); on smaller screens they stack.
 */
export function Honors() {
  return (
    <section id="honors" data-pin-x className="relative scroll-mt-24">
      <div className="lg:sticky lg:top-0 lg:h-screen lg:overflow-hidden lg:flex lg:flex-col lg:justify-center py-14 md:py-20 lg:py-0">
        <div className="max-w-7xl w-full mx-auto px-6 md:px-10">
          <SectionHeader index="05" title="Battle record" jp="戦績">
            Hackathons are where I stress-test how fast I can go from idea to working product.
          </SectionHeader>
        </div>

        <ol data-pin-track className="flex flex-col lg:flex-row gap-4 md:gap-5 px-6 md:px-10 lg:pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] lg:pr-[20vw] lg:w-max will-change-transform">
          {honors.map((h, i) => (
            <li
              key={h.title}
              onPointerMove={trackSpot}
              className="spot group reveal relative lg:w-[400px] shrink-0 rounded-3xl border border-border bg-card p-6 md:p-8 flex flex-col"
              style={{ "--spot": accentVar[h.accent], "--reveal-delay": `${i * 70}ms` } as React.CSSProperties}
            >
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                <span className="tabular-nums">{String(i + 1).padStart(2, "0")} / {String(honors.length).padStart(2, "0")}</span>
                <span>{h.field}</span>
              </div>
              <p className={`mt-8 lg:mt-14 font-wide font-black uppercase leading-[0.9] tracking-tight text-5xl md:text-6xl ${accentText[h.accent]} transition-transform duration-500 origin-left group-hover:scale-105`}>
                {h.rank}
              </p>
              <h3 className="mt-5 font-wide font-bold text-xl leading-snug">{h.title}</h3>
              <p className="mt-2 text-muted-foreground leading-relaxed">{h.detail}</p>
            </li>
          ))}
        </ol>

        <div className="hidden lg:block max-w-7xl w-full mx-auto px-10 mt-8" aria-hidden="true">
          <div className="h-0.5 bg-border overflow-hidden"><div className="pin-bar h-full bg-gradient-to-r from-accent to-hot origin-left" /></div>
        </div>
      </div>
    </section>
  )
}
