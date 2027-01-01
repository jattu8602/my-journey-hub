import { useEffect, useRef, useState } from "react"
import { Hammer, Sparkles, Trophy } from "lucide-react"
import { arcs, type JourneyEntry } from "@/data/portfolio"
import { SectionHeader } from "./SectionHeader"

const kind: Record<JourneyEntry["kind"], { icon: typeof Hammer; dot: string; text: string; label: string }> = {
  build: { icon: Hammer, dot: "bg-accent", text: "text-accent", label: "Build" },
  win: { icon: Trophy, dot: "bg-amber", text: "text-amber", label: "Win" },
  learn: { icon: Sparkles, dot: "bg-cyan", text: "text-cyan", label: "Learn" },
}

/** How far the viewport centre has travelled through the element, 0 to 1. */
function useScrollFill<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [fill, setFill] = useState(0)
  useEffect(() => {
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const el = ref.current
        if (!el) return
        const r = el.getBoundingClientRect()
        setFill(Math.max(0, Math.min(1, (window.innerHeight * 0.6 - r.top) / r.height)))
      })
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
      cancelAnimationFrame(frame)
    }
  }, [])
  return { ref, fill }
}

export function Journey() {
  const { ref, fill } = useScrollFill<HTMLDivElement>()
  return (
    <section id="journey" className="scroll-mt-24 max-w-7xl mx-auto px-6 md:px-10 py-14 md:py-20">
      <SectionHeader index="04" title="The story so far" jp="物語">
        Three arcs in, and the next one is still being written.
      </SectionHeader>

      <div ref={ref} className="relative">
        {/* rail */}
        <div className="absolute left-[7px] md:left-[calc(16rem+7px)] top-2 bottom-2 w-px bg-border" aria-hidden="true">
          <div className="w-full bg-gradient-to-b from-accent to-hot origin-top" style={{ height: `${fill * 100}%` }} />
        </div>

        <div className="space-y-16">
          {arcs.map((arc) => (
            <div key={arc.id} className="md:grid md:grid-cols-[16rem_1fr]">
              <div className="reveal pl-8 md:pl-0 md:pr-10 mb-8 md:mb-0">
                <div className="md:sticky md:top-28">
                  <div className="flex items-end gap-3">
                    <span className="font-jp text-6xl md:text-7xl leading-none text-accent" aria-hidden="true">{arc.kanji}</span>
                    <span className="font-mono text-sm text-muted-foreground pb-1.5">{arc.year}</span>
                  </div>
                  <h3 className="mt-3 font-wide font-black uppercase text-xl md:text-2xl">{arc.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{arc.summary}</p>
                </div>
              </div>

              <ol className="space-y-4">
                {arc.entries.map((e, i) => {
                  const k = kind[e.kind]
                  return (
                    <li key={`${e.org}-${i}`} className="reveal relative pl-8 md:pl-10" style={{ "--reveal-delay": `${Math.min(i, 3) * 60}ms` } as React.CSSProperties}>
                      <span className={`absolute left-0 top-6 w-[15px] h-[15px] rounded-full border-[3px] border-background ${k.dot}`} aria-hidden="true" />
                      <div className="group rounded-2xl border border-border bg-card p-5 md:p-6 transition-colors hover:border-foreground/25">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <span className={`inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] ${k.text}`}>
                            <k.icon className="w-3.5 h-3.5" /> {k.label}
                          </span>
                          <span className="font-mono text-[11px] text-muted-foreground">{e.when}</span>
                        </div>
                        <h4 className="mt-2 font-body font-bold text-lg leading-snug">
                          {e.title} <span className="text-muted-foreground font-medium">· {e.org}</span>
                        </h4>
                        <p className="mt-1.5 text-muted-foreground leading-relaxed">{e.description}</p>
                        <ul className="mt-3 flex flex-wrap gap-1.5">
                          {e.tags.map((t) => <li key={t} className="rounded-full bg-secondary px-2.5 py-0.5 font-mono text-[10.5px] text-muted-foreground">{t}</li>)}
                        </ul>
                      </div>
                    </li>
                  )
                })}
              </ol>
            </div>
          ))}

          {/* the fourth act */}
          <div className="md:grid md:grid-cols-[16rem_1fr]">
            <div className="reveal pl-8 md:pl-0 md:pr-10 mb-8 md:mb-0">
              <div className="flex items-end gap-3">
                <span className="font-jp text-6xl md:text-7xl leading-none text-outline" aria-hidden="true">結</span>
                <span className="font-mono text-sm text-muted-foreground pb-1.5">Next</span>
              </div>
            </div>
            <div className="reveal relative pl-8 md:pl-10">
              <span className="absolute left-0 top-6 w-[15px] h-[15px] rounded-full border-[3px] border-background bg-emerald-400" aria-hidden="true">
                <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping-soft" />
              </span>
              <a href="#contact" className="block rounded-2xl border border-dashed border-accent/60 bg-accent/5 p-5 md:p-6 transition-colors hover:bg-accent/10">
                <h3 className="font-wide font-black uppercase text-xl md:text-2xl">Next arc: your team?</h3>
                <p className="mt-1.5 text-muted-foreground">I'm open for roles. If you're building something ambitious, let's talk.</p>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
