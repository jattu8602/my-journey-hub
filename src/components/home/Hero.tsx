import { useState } from "react"
import { ArrowDown, ArrowUpRight, Mail, MapPin } from "lucide-react"
import { SiGithub, SiLeetcode, SiX, SiYoutube } from "react-icons/si"
import { FaLinkedin } from "react-icons/fa"
import { profile, stats } from "@/data/portfolio"
import { Character } from "./Character"
import { Chip } from "./Chip"
import { useCountUp, useInView, useTypewriter } from "./lib"
import { HalftoneField } from "./motion/HalftoneField"
import { SplitText } from "./motion/SplitText"

const chipLines = ["yo!", "ship it.", "PRs welcome!", "he debugs me at 3am", "hire him, fr"]
const glyphs = [
  { t: "{ }", x: "4%", y: "72%", d: 0 },
  { t: "</>", x: "86%", y: "66%", d: 1.4 },
  { t: "=>", x: "8%", y: "36%", d: 2.6 },
  { t: "0x1F", x: "82%", y: "16%", d: 3.8 },
  { t: "fn()", x: "0%", y: "54%", d: 5 },
]

const socials = [
  { href: profile.links.github, icon: SiGithub, label: "GitHub" },
  { href: profile.links.linkedin, icon: FaLinkedin, label: "LinkedIn" },
  { href: profile.links.x, icon: SiX, label: "X" },
  { href: profile.links.youtube, icon: SiYoutube, label: "YouTube" },
  { href: profile.links.leetcode, icon: SiLeetcode, label: "LeetCode" },
]

function Stat({ value, prefix = "", suffix = "", label, run, delay }: { value: number; prefix?: string; suffix?: string; label: string; run: boolean; delay: number }) {
  const n = useCountUp(value, run)
  return (
    <div className="reveal px-4 py-5 md:px-6 md:py-6 text-center md:text-left" style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}>
      <div className="font-wide font-black text-2xl sm:text-3xl md:text-4xl text-grad tabular-nums">
        {prefix}{n.toLocaleString("en-US")}{suffix}
      </div>
      <div className="mt-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-muted-foreground">{label}</div>
    </div>
  )
}

export function Hero() {
  const role = useTypewriter(profile.roles)
  const [line, setLine] = useState(0)
  const { ref: statsRef, inView } = useInView<HTMLDivElement>(0.4)

  return (
    <section id="hero" data-progress="exit" className="relative overflow-hidden scroll-mt-24">
      {/* backdrop */}
      <HalftoneField className="absolute inset-0 w-full h-full [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_82%)]" />
      <div className="absolute -top-40 right-[-10%] w-[720px] h-[720px] rounded-full bg-accent/20 blur-[140px]" aria-hidden="true" />
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {Array.from({ length: 8 }, (_, i) => (
          <span
            key={i}
            className={`speedline absolute right-[-12%] h-px ${i % 2 ? "bg-accent" : "bg-foreground"}`}
            style={{ top: `${12 + i * 11}%`, width: `${80 + ((i * 53) % 110)}px`, animationDelay: `-${(i * 0.67) % 3}s`, animationDuration: `${2.4 + (i % 4) * 0.5}s` }}
          />
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 pt-24 md:pt-28 pb-10 min-h-[100svh] flex flex-col justify-center">
        <div className="grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] gap-10 lg:gap-10 items-center">
          {/* copy */}
          <div className="hero-par-copy order-2 lg:order-1 min-w-0">
            <div className="hero-in inline-flex items-center gap-2.5 rounded-full border border-border bg-card px-3.5 py-1.5" style={{ "--d": "0ms" } as React.CSSProperties}>
              <span className="relative flex w-2 h-2">
                <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping-soft" />
                <span className="relative w-2 h-2 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em]">{profile.status}</span>
            </div>

            <p className="hero-in mt-7 font-jp text-sm tracking-[0.2em] text-muted-foreground" aria-hidden="true" style={{ "--d": "80ms" } as React.CSSProperties}>{profile.nameJp}</p>

            <h1 className="hero-title mt-3 font-wide font-black uppercase leading-[0.95] tracking-tight text-[clamp(2rem,10.2vw,5.5rem)] lg:text-[clamp(2.3rem,5.1vw,4.5rem)]">
              <span className="block"><SplitText text={profile.first} /></span>
              <span className="block"><SplitText text={profile.last} gradient delay={160} /></span>
            </h1>

            <div className="hero-in mt-6 inline-flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-2.5 font-mono text-sm sm:text-base min-h-[46px]" style={{ "--d": "520ms" } as React.CSSProperties}>
              <span className="text-accent font-bold">&gt;</span>
              <span aria-live="off">{role}</span>
              <span className="w-2 h-[1.1em] bg-accent animate-caret rounded-[2px]" aria-hidden="true" />
            </div>

            <p className="hero-in mt-6 max-w-xl text-base md:text-lg text-muted-foreground leading-relaxed" style={{ "--d": "620ms" } as React.CSSProperties}>{profile.intro}</p>

            <div className="hero-in mt-8 flex flex-wrap items-center gap-3" style={{ "--d": "720ms" } as React.CSSProperties}>
              <a href="#projects" data-magnetic className="group inline-flex items-center gap-2.5 rounded-full bg-accent text-ink font-mono text-sm font-bold px-6 py-3.5">
                See what I've shipped
                <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
              </a>
              <a href={`mailto:${profile.email}`} data-magnetic className="group inline-flex items-center gap-2.5 rounded-full border border-border bg-card font-mono text-sm font-bold px-6 py-3.5 hover:border-accent">
                <Mail className="w-4 h-4 text-accent" />
                Email me
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            <div className="hero-in mt-8 flex flex-wrap items-center gap-x-5 gap-y-3" style={{ "--d": "820ms" } as React.CSSProperties}>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                <MapPin className="w-3.5 h-3.5 text-accent" /> Bhopal, India
              </span>
              <span className="h-4 w-px bg-border hidden sm:block" />
              <div className="flex items-center gap-1">
                {socials.map(({ href, icon: Icon, label }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="p-2 rounded-full text-muted-foreground hover:text-accent hover:bg-card transition-colors">
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* stage */}
          <div className="hero-par-stage order-1 lg:order-2">
          <div className="hero-stage relative mx-auto w-full max-w-[300px] sm:max-w-[400px] lg:max-w-[520px] aspect-square">
            <div className="absolute inset-[6%] rounded-full bg-gradient-to-b from-[#ffc247] via-[#ff8a1f] to-[#ff3d6e] overflow-hidden">
              <div className="absolute inset-0 bg-halftone [mask-image:linear-gradient(to_bottom,transparent_35%,black)]" />
            </div>
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-accent/70 animate-spin-slow" aria-hidden="true" />
            <div className="absolute -inset-[4%] rounded-full border border-foreground/40 [mask-image:conic-gradient(black_45deg,transparent_45deg)] animate-[spin-slow_16s_linear_infinite_reverse]" aria-hidden="true" />
            {glyphs.map((g) => (
              <span key={g.t} className="floatglyph absolute font-mono text-xs sm:text-sm font-bold text-foreground/80" style={{ left: g.x, top: g.y, animationDelay: `-${g.d}s` }} aria-hidden="true">{g.t}</span>
            ))}
            <div className="absolute inset-x-0 bottom-0 top-[-4%] overflow-hidden rounded-b-[46%]">
              <Character className="absolute left-1/2 -translate-x-1/2 bottom-[-9%] h-[104%] w-auto max-w-none" />
            </div>

            <button
              type="button"
              onClick={() => setLine((l) => (l + 1) % chipLines.length)}
              className="group absolute -left-2 sm:-left-6 top-[4%] w-16 sm:w-20 lg:w-24 animate-float cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-2xl"
              aria-label="Chip the mascot. Click for a new line."
              data-cursor="Poke"
            >
              <Chip className="w-full h-auto drop-shadow-[0_8px_24px_hsl(var(--accent)/0.35)] transition-transform group-hover:scale-110 group-active:scale-95" />
              <span key={line} className="animate-pop origin-bottom-left absolute left-[78%] bottom-[84%] whitespace-nowrap rounded-full rounded-bl-sm bg-foreground text-background font-mono text-[11px] font-bold px-3 py-1.5">
                {chipLines[line]}
              </span>
            </button>

            <span className="hidden sm:flex absolute -right-2 top-1/2 -translate-y-1/2 flex-col items-center gap-1 font-jp text-xs text-foreground/60" aria-hidden="true">
              <span className="w-3.5 h-0.5 bg-accent mb-2" />
              {[..."フルスタック開発者"].map((c, i) => <span key={i}>{c}</span>)}
            </span>
          </div>
          </div>
        </div>

        {/* stats */}
        <div ref={statsRef} className="mt-12 md:mt-16 grid grid-cols-2 md:grid-cols-4 rounded-2xl border border-border bg-card/70 backdrop-blur divide-x divide-y md:divide-y-0 divide-border overflow-hidden">
          {stats.map((s, i) => <Stat key={s.label} {...s} run={inView} delay={i * 90} />)}
        </div>
      </div>
    </section>
  )
}
