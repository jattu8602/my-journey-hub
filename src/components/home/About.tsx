import { useEffect, useState } from "react"
import { GraduationCap, MapPin, Rocket, Telescope, Trophy } from "lucide-react"
import { education } from "@/data/portfolio"
import { Slab, Wave, tones, type Tone } from "@/components/ol/bits"
import { SectionHeader } from "./SectionHeader"
import { ScrubText } from "./motion/ScrubText"

const now: { label: string; text: string; tone: Tone; icon: typeof Rocket }[] = [
  { label: "Shipping", tone: "yellow", icon: Rocket, text: "Products real students use every day: NotesMates, PresentSir and Outlawed 2.0." },
  { label: "Exploring", tone: "peach", icon: Telescope, text: "AI features inside products, and ESP32 hardware that talks to the cloud." },
  { label: "Competing", tone: "blue", icon: Trophy, text: "Hackathons. Four finals and podiums so far, one of them solo." },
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
    <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-14 md:px-10 md:py-20">
      <SectionHeader index="01" label="About" title={<>The short <Slab animate>version</Slab></>} />

      <ScrubText
        className="mb-10 max-w-5xl font-display font-extrabold leading-[1.16] tracking-tight text-[clamp(1.5rem,3.7vw,2.9rem)] md:mb-14"
        parts={[
          "I'd rather",
          { text: "ship a product", accent: true },
          "than finish a tutorial. So I build the whole thing: the web platform, the mobile app and the",
          { text: "ESP32 hardware", accent: true },
          "behind it.",
        ]}
      />

      <div className="grid gap-4 md:gap-5 lg:grid-cols-3">
        <div className="card-ol reveal p-7 md:p-9 lg:col-span-2">
          <div className="max-w-3xl space-y-4 text-base leading-relaxed text-ink2 md:text-lg">
            <p>
              I'm a Computer Science student at <strong className="font-bold text-ink">LNCT Bhopal</strong>, specialising in
              AI & Data Science. My curiosity runs the whole stack, from low-level C/C++ to ML models and full-stack web apps.
            </p>
            <p>
              Day to day I live in <strong className="font-bold text-ink">Next.js and TypeScript</strong>, reach for{" "}
              <strong className="font-bold text-ink">React Native and Flutter</strong> on mobile, and write{" "}
              <strong className="font-bold text-ink">ESP32 firmware</strong> when the problem needs hardware. The products
              I've launched have passed <strong className="font-bold text-ink">100K+ page views</strong>.
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:gap-5">
          <div className="tile reveal bg-t-mint p-6 md:p-7" style={{ "--reveal-delay": "90ms" } as React.CSSProperties}>
            <Wave className="right-0 top-0 w-28 text-leaf/20" />
            <div className="flex items-center justify-between">
              <span className="eyebrow inline-flex items-center gap-2 text-a-green"><MapPin className="h-3.5 w-3.5" /> Based in</span>
              <span className="tag bg-paper/70 text-ink tabular-nums">{time} IST</span>
            </div>
            <p className="mt-4 font-display text-2xl font-extrabold">Bhopal, India</p>
            <p className="mt-1 text-sm text-ink2">Open to remote and on-site roles.</p>
          </div>

          <div className="tile reveal bg-t-lav p-6 md:p-7" style={{ "--reveal-delay": "160ms" } as React.CSSProperties}>
            <Wave className="right-0 top-0 w-28 text-grape-2/20" />
            <span className="eyebrow inline-flex items-center gap-2 text-a-purple"><GraduationCap className="h-3.5 w-3.5" /> Education</span>
            <ul className="mt-4 space-y-3">
              {education.map((e) => (
                <li key={e.school}>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-display font-bold">{e.school}</span>
                    <span className="shrink-0 font-mono text-[11px] text-ink2">{e.period}</span>
                  </div>
                  <p className="text-sm text-ink2">{e.degree}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {now.map((item, i) => {
          const t = tones[item.tone]
          return (
            <div key={item.label} className={`tile reveal lift ${t.tile} p-6 md:p-7`} style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}>
              <Wave className={`right-0 top-0 w-24 ${t.blob}`} />
              <span className={`eyebrow inline-flex items-center gap-2 ${t.text}`}><item.icon className="h-3.5 w-3.5" /> {item.label}</span>
              <p className="mt-3 leading-relaxed text-ink">{item.text}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
