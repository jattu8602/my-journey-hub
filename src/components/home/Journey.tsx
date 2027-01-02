import { useEffect, useRef, useState } from "react"
import { Hammer, Sparkles, Trophy } from "lucide-react"
import { arcs, type JourneyEntry } from "@/data/portfolio"
import { Jugnu } from "@/components/ol/Jugnu"
import { Slab, Wave, tones, type Tone } from "@/components/ol/bits"
import { goSection } from "@/lib/nav"
import { SectionHeader } from "./SectionHeader"

const kind: Record<JourneyEntry["kind"], { icon: typeof Hammer; dot: string; tone: Tone; label: string }> = {
  build: { icon: Hammer, dot: "bg-tang", tone: "peach", label: "Build" },
  win: { icon: Trophy, dot: "bg-sun", tone: "yellow", label: "Win" },
  learn: { icon: Sparkles, dot: "bg-leaf", tone: "mint", label: "Learn" },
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
    <section id="journey" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-14 md:px-10 md:py-20">
      <SectionHeader index="04" label="Journey" dots="text-grape-2" title={<>The story, <Slab animate>so far</Slab></>}>
        Three arcs in, and the next one is still being written.
      </SectionHeader>

      <div ref={ref} className="relative">
        {/* rail: a dotted line that fills in as you scroll */}
        <div className="absolute bottom-2 left-[6px] top-2 w-1 md:left-[calc(15rem+6px)]" aria-hidden="true">
          <div className="dotline-y absolute inset-0 text-ink/25" />
          <div className="dotline-y absolute inset-x-0 top-0 text-grape-2" style={{ height: `${fill * 100}%` }} />
        </div>

        <div className="space-y-14">
          {arcs.map((arc, a) => (
            <div key={arc.id} className="md:grid md:grid-cols-[15rem_1fr]">
              <div className="reveal mb-7 pl-8 md:mb-0 md:pl-0 md:pr-10">
                <div className="md:sticky md:top-24">
                  <span className="tag bg-t-lav text-a-purple">Arc {String(a + 1).padStart(2, "0")}</span>
                  <p className="mt-3 font-display text-5xl font-black leading-none md:text-6xl">{arc.year}</p>
                  <h3 className="mt-3 font-display text-xl font-extrabold md:text-2xl">{arc.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink2">{arc.summary}</p>
                </div>
              </div>

              <ol className="space-y-4">
                {arc.entries.map((e, i) => {
                  const k = kind[e.kind]
                  const t = tones[k.tone]
                  return (
                    <li key={`${e.org}-${i}`} className="reveal relative pl-8 md:pl-10" style={{ "--reveal-delay": `${Math.min(i, 3) * 60}ms` } as React.CSSProperties}>
                      <span className={`absolute left-0 top-6 h-4 w-4 rounded-full border-[3px] border-paper ${k.dot}`} aria-hidden="true" />
                      <div className="card-ol lift p-5 md:p-6">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                          <span className={`tag ${t.tile} ${t.text}`}><k.icon className="h-3 w-3" /> {k.label}</span>
                          <span className="font-mono text-[11px] text-ink2">{e.when}</span>
                        </div>
                        <h4 className="mt-3 font-display text-lg font-extrabold leading-snug">
                          {e.title} <span className="font-body font-semibold text-ink2">· {e.org}</span>
                        </h4>
                        <p className="mt-1.5 leading-relaxed text-ink2">{e.description}</p>
                        <ul className="mt-3 flex flex-wrap gap-1.5">
                          {e.tags.map((tag) => <li key={tag} className="chip">{tag}</li>)}
                        </ul>
                      </div>
                    </li>
                  )
                })}
              </ol>
            </div>
          ))}

          {/* the next arc */}
          <div className="md:grid md:grid-cols-[15rem_1fr]">
            <div className="reveal mb-7 pl-8 md:mb-0 md:pl-0 md:pr-10">
              <span className="tag bg-t-mint text-a-green">Next arc</span>
              <p className="mt-3 font-display text-5xl font-black leading-none text-ink/25 md:text-6xl">20??</p>
            </div>
            <div className="reveal relative pl-8 md:pl-10">
              <span className="absolute left-0 top-6 h-4 w-4 rounded-full border-[3px] border-paper bg-leaf" aria-hidden="true">
                <span className="absolute inset-0 rounded-full bg-leaf animate-ping-soft" />
              </span>
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); goSection("contact") }}
                className="tile lift flex items-center gap-4 bg-t-mint p-5 md:p-6"
              >
                <Wave className="right-0 top-0 w-32 text-leaf/20" />
                <Jugnu wave shadow={false} className="h-20 w-auto shrink-0" />
                <span>
                  <span className="block font-display text-xl font-extrabold md:text-2xl">Next arc: your team?</span>
                  <span className="mt-1 block text-ink2">I'm open for roles. If you're building something ambitious, let's talk.</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
