import { useEffect, useState } from "react"
import { GraduationCap, MapPin, Zap } from "lucide-react"
import { education } from "@/data/portfolio"
import { SectionHeader } from "./SectionHeader"
import { trackSpot } from "./lib"
import { ScrubText } from "./motion/ScrubText"

const now = [
  { label: "Shipping", text: "Products real students use every day: NotesMates, PresentSir and Outlawed 2.0." },
  { label: "Exploring", text: "AI features inside products, and ESP32 hardware that talks to the cloud." },
  { label: "Competing", text: "Hackathons. Four finals and podiums so far, one of them solo." },
]

function useIstClock() {
  const format = () => new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date())
  const [time, setTime] = useState(format)
  useEffect(() => {
    const id = setInterval(() => setTime(format()), 20_000)
    return () => clearInterval(id)
  }, [])
  return time
}

export function About() {
  const time = useIstClock()
  return (
    <section id="about" className="scroll-mt-24 max-w-7xl mx-auto px-6 md:px-10 py-14 md:py-20">
      <SectionHeader index="01" title="About" jp="自己紹介" />

      <ScrubText
        className="mb-12 md:mb-16 max-w-5xl font-wide font-bold leading-[1.18] tracking-tight text-[clamp(1.5rem,4.1vw,3.25rem)]"
        parts={[
          "I'd rather",
          { text: "ship a product", accent: true },
          "than finish a tutorial. So I build the whole thing: the web platform, the mobile app and the",
          { text: "ESP32 hardware", accent: true },
          "behind it.",
        ]}
      />

      <div className="grid lg:grid-cols-3 gap-4 md:gap-5">
        <div onPointerMove={trackSpot} className="spot reveal lg:col-span-2 rounded-3xl border border-border bg-card p-7 md:p-10">
          <div className="space-y-4 text-muted-foreground text-base md:text-lg leading-relaxed max-w-3xl">
            <p>
              I'm a Computer Science student at <strong className="text-foreground font-semibold">LNCT Bhopal</strong>, specialising in
              AI & Data Science. My curiosity runs the whole stack, from low-level C/C++ to ML models and full-stack web apps.
            </p>
            <p>
              Day to day I live in <strong className="text-foreground font-semibold">Next.js and TypeScript</strong>, reach for{" "}
              <strong className="text-foreground font-semibold">React Native and Flutter</strong> on mobile, and write{" "}
              <strong className="text-foreground font-semibold">ESP32 firmware</strong> when the problem needs hardware. The products
              I've launched have passed <strong className="text-foreground font-semibold">100K+ page views</strong>.
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:gap-5">
          <div onPointerMove={trackSpot} className="spot reveal rounded-3xl border border-border bg-card p-6 md:p-7" style={{ "--reveal-delay": "90ms", "--spot": "var(--cyan)" } as React.CSSProperties}>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground"><MapPin className="w-3.5 h-3.5 text-cyan" /> Based in</span>
              <span className="font-mono text-[11px] text-muted-foreground tabular-nums">{time} IST</span>
            </div>
            <p className="mt-4 font-wide font-bold text-2xl">Bhopal, India</p>
            <p className="mt-1 text-sm text-muted-foreground">Open to remote and on-site roles.</p>
          </div>

          <div onPointerMove={trackSpot} className="spot reveal rounded-3xl border border-border bg-card p-6 md:p-7" style={{ "--reveal-delay": "160ms", "--spot": "var(--violet)" } as React.CSSProperties}>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground"><GraduationCap className="w-3.5 h-3.5 text-violet" /> Education</span>
            <ul className="mt-4 space-y-3">
              {education.map((e) => (
                <li key={e.school}>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-semibold">{e.school}</span>
                    <span className="font-mono text-[11px] text-muted-foreground shrink-0">{e.period}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{e.degree}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {now.map((item, i) => (
          <div key={item.label} onPointerMove={trackSpot} className="spot reveal rounded-3xl border border-border bg-card p-6 md:p-7" style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-accent"><Zap className="w-3.5 h-3.5" /> {item.label}</span>
            <p className="mt-3 text-foreground/90 leading-relaxed">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
