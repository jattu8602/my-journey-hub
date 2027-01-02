import { useState } from "react"
import { ArrowDown, ArrowUpRight, GraduationCap, MapPin } from "lucide-react"
import { profile, stats } from "@/data/portfolio"
import { Jugnu } from "@/components/ol/Jugnu"
import { Sparkle, Wave, toneOrder, tones } from "@/components/ol/bits"
import { goSection } from "@/lib/nav"
import { useCountUp, useInView, useTypewriter } from "./lib"
import { SplitText } from "./motion/SplitText"

const jugnuLines = ["Hi, I'm Jugnu!", "ship it.", "he debugs me at 3am", "PRs welcome!", "hire him, fr"]

function Stat({ value, prefix = "", suffix = "", label, run, index }: { value: number; prefix?: string; suffix?: string; label: string; run: boolean; index: number }) {
  const n = useCountUp(value, run)
  const t = tones[toneOrder[index % 4]]
  return (
    <div className={`tile reveal lift ${t.tile} px-5 py-5 md:px-6 md:py-6`} style={{ "--reveal-delay": `${index * 90}ms` } as React.CSSProperties}>
      <Wave className={`right-0 top-0 w-24 md:w-28 ${t.blob}`} />
      <div className={`font-display text-[1.9rem] font-black leading-none tabular-nums md:text-[2.6rem] ${t.text}`}>
        {prefix}{n.toLocaleString("en-US")}{suffix}
      </div>
      <div className="mt-2 text-[13.5px] font-semibold text-ink2">{label}</div>
    </div>
  )
}

export function Hero() {
  const role = useTypewriter(profile.roles)
  const [line, setLine] = useState(0)
  const [pokes, setPokes] = useState(0)
  const { ref: statsRef, inView } = useInView<HTMLDivElement>(0.4)

  const poke = () => {
    setLine((l) => (l + 1) % jugnuLines.length)
    setPokes((p) => p + 1)
  }

  return (
    <section id="hero" data-progress="exit" className="relative scroll-mt-24 overflow-hidden">
      <Wave className="pointer-events-none absolute -right-16 -top-10 w-[460px] text-t-lav" />
      <Wave corner="bl" className="pointer-events-none absolute -left-24 bottom-24 w-[380px] text-t-yellow/70" />

      <div className="relative mx-auto max-w-6xl px-5 pb-10 pt-6 md:px-10 md:pt-10">
        <div className="grid items-center gap-8 lg:min-h-[calc(100svh-17rem)] lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:gap-6">
          {/* copy */}
          <div className="hero-par-copy order-2 min-w-0 lg:order-1">
            <h1 className="hero-title font-display font-black leading-[1.04] text-[clamp(2.5rem,10.5vw,4.25rem)] lg:text-[clamp(2.9rem,4.7vw,4.75rem)]">
              <span className="block"><SplitText text="Hi, I'm Nitesh." /></span>
              <span className="mt-1 block">
                <SplitText text="I ship" delay={170} />{" "}
                <span className="slab hero-slab">products</span>
              </span>
              <span className="mt-1 block"><SplitText text="people use." delay={340} /></span>
            </h1>

            <div className="hero-in mt-7 inline-flex min-h-[44px] items-center gap-2.5 rounded-full bg-paper2 px-4 py-2.5 font-mono text-[13px] sm:text-sm" style={{ "--d": "520ms" } as React.CSSProperties}>
              <span className="font-bold text-a-purple">&gt;</span>
              <span aria-live="off">{role}</span>
              <span className="h-[1.1em] w-2 rounded-[2px] bg-tang animate-caret" aria-hidden="true" />
            </div>

            <p className="hero-in mt-5 max-w-xl text-base leading-relaxed text-ink2 md:text-lg" style={{ "--d": "620ms" } as React.CSSProperties}>{profile.intro}</p>

            <div className="hero-in mt-7 flex flex-wrap items-center gap-3" style={{ "--d": "720ms" } as React.CSSProperties}>
              <a
                href="#flagship"
                onClick={(e) => { e.preventDefault(); goSection("flagship") }}
                data-magnetic
                className="btn btn-primary group"
              >
                See what I've shipped
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              </a>
              <a href={`mailto:${profile.email}`} data-magnetic className="btn btn-ghost group">
                Say hello
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>

            <div className="hero-in mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-semibold text-ink2" style={{ "--d": "820ms" } as React.CSSProperties}>
              <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4 text-tang" /> Bhopal, India</span>
              <span className="inline-flex items-center gap-1.5"><GraduationCap className="h-4 w-4 text-grape-2" /> B.Tech CSE (AI & DS), LNCT Bhopal</span>
            </div>
          </div>

          {/* stage */}
          <div className="hero-par-stage order-1 lg:order-2">
            <div className="hero-stage relative mx-auto aspect-square w-full max-w-[270px] sm:max-w-[350px] lg:max-w-[430px]">
              <div className="absolute inset-[9%] rounded-full bg-lav" />
              <div className="absolute inset-0 rounded-full border-[3px] border-dotted border-tang/70 animate-spin-slow" aria-hidden="true" />
              <Sparkle className="absolute left-[3%] top-[22%] w-5 text-grape-2 animate-twinkle" />
              <Sparkle className="absolute right-[5%] top-[10%] w-4 text-leaf animate-twinkle" style={{ animationDelay: "-1.2s" }} />
              <Sparkle className="absolute bottom-[12%] left-[10%] w-3.5 text-tang animate-twinkle" style={{ animationDelay: "-2.1s" }} />

              <button
                type="button"
                onClick={poke}
                className="absolute inset-[13%] grid place-items-center rounded-full"
                aria-label="Jugnu the firefly. Tap him for a new line."
                data-cursor="Poke"
              >
                <span key={pokes} className={`block h-full ${pokes ? "j-hop" : ""}`}>
                  <Jugnu track wave className="h-full w-auto" />
                </span>
              </button>

              <span key={line} className="absolute bottom-[86%] left-[56%] origin-bottom-left whitespace-nowrap rounded-full rounded-bl-md bg-pill px-3.5 py-2 font-display text-[13px] font-bold text-pill-fg animate-pop" aria-live="polite">
                {jugnuLines[line]}
              </span>

              <div className="absolute -right-[2%] bottom-[5%] rotate-[4deg] rounded-2xl border border-line bg-card px-4 py-2.5 shadow-[0_14px_30px_-18px_hsl(var(--ink)/0.6)]">
                <p className="font-display text-base font-extrabold leading-tight">Jugnu</p>
                <p className="text-[12px] text-ink2">firefly · build companion</p>
              </div>
            </div>
          </div>
        </div>

        {/* stats */}
        <div ref={statsRef} className="mt-10 grid grid-cols-2 gap-3 md:mt-12 md:grid-cols-4 md:gap-4">
          {stats.map((s, i) => <Stat key={s.label} {...s} run={inView} index={i} />)}
        </div>
      </div>
    </section>
  )
}
