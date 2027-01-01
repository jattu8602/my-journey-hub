import { useEffect, useRef, useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { SiGoogleplay } from "react-icons/si"
import { flagship } from "@/data/portfolio"
import { SectionHeader } from "./SectionHeader"
import { trackSpot } from "./lib"

type Chapter = (typeof flagship.chapters)[number]

function Media({ chapter, play }: { chapter: Chapter; play: boolean }) {
  const video = useRef<HTMLVideoElement>(null)
  // The clip only runs while its chapter is on screen.
  useEffect(() => {
    const v = video.current
    if (!v) return
    if (play && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) v.play().catch(() => {})
    else v.pause()
  }, [play])

  if ("video" in chapter && chapter.video) {
    return <video ref={video} src={chapter.video} poster={chapter.media} muted loop playsInline preload="none" className="w-full h-full object-cover object-top" />
  }
  return <img src={chapter.media} alt={`Outlawed: ${chapter.kicker}`} width={1200} height={750} loading="lazy" decoding="async" className="w-full h-full object-cover object-top" />
}

function Frame({ url, children }: { url: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl md:rounded-3xl border border-border bg-card overflow-hidden shadow-[0_40px_100px_-40px_hsl(var(--foreground)/0.45)]">
      <div className="flex items-center gap-3 px-4 py-2.5 border-b border-border">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-hot" /><span className="w-2.5 h-2.5 rounded-full bg-amber" /><span className="w-2.5 h-2.5 rounded-full bg-cyan" />
        </span>
        <span className="flex-1 truncate rounded-full bg-secondary px-3 py-1 font-mono text-[10.5px] text-muted-foreground">{url}</span>
      </div>
      <div className="relative aspect-[16/10]">{children}</div>
    </div>
  )
}

/**
 * Outlawed 2.0 told as a scroll-through: the chapters scroll past on the left while the browser
 * frame on the right stays pinned and wipes to the matching screen. On small screens each chapter
 * simply carries its own screen.
 */
export function Flagship() {
  const [active, setActive] = useState(0)
  const chapters = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index))
      }),
      { rootMargin: "-45% 0px -45% 0px" },
    )
    chapters.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section id="flagship" className="scroll-mt-24 max-w-7xl mx-auto px-6 md:px-10 py-14 md:py-20">
      <SectionHeader index="02" title={flagship.name} jp={flagship.jp}>{flagship.lead}</SectionHeader>

      <div className="reveal flex flex-wrap items-center gap-3 -mt-4 mb-10">
        <a href={flagship.href} target="_blank" rel="noopener noreferrer" data-magnetic data-cursor="Visit" className="group inline-flex items-center gap-2.5 rounded-full bg-accent text-ink font-mono text-sm font-bold px-6 py-3.5">
          outlawed.live <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
        <a href={flagship.playStore} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card font-mono text-sm font-bold px-6 py-3.5 transition-colors hover:border-accent">
          <SiGoogleplay className="w-4 h-4 text-accent" /> Android app
        </a>
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Solo build · design to deploy</span>
      </div>

      <dl className="grid grid-cols-2 md:grid-cols-4 rounded-2xl border border-border bg-card divide-x divide-y md:divide-y-0 divide-border overflow-hidden mb-6 lg:mb-0">
        {flagship.facts.map((f, i) => (
          <div key={f.label} className="reveal px-5 py-5 md:px-6 md:py-6" style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}>
            <dt className="sr-only">{f.label}</dt>
            <dd className="font-wide font-black text-3xl md:text-5xl text-grad tabular-nums">{f.value}</dd>
            <dd className="mt-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted-foreground" aria-hidden="true">{f.label}</dd>
          </div>
        ))}
      </dl>

      <div className="lg:grid lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-14">
        <ol>
          {flagship.chapters.map((c, i) => (
            <li
              key={c.id}
              ref={(el) => (chapters.current[i] = el)}
              data-index={i}
              className="flag-chapter py-10 lg:py-0 lg:min-h-[86vh] flex flex-col justify-center"
              data-active={active === i || undefined}
            >
              <div className="lg:hidden mb-6 reveal">
                <Frame url={c.url}><Media chapter={c} play={active === i} /></Frame>
              </div>
              <p className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
                <span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span className="h-px w-8 bg-accent" />
                {c.kicker}
              </p>
              <h3 className="mt-4 font-wide font-bold tracking-tight leading-[1.08] text-2xl sm:text-3xl md:text-[2.5rem]">{c.title}</h3>
              <p className="mt-5 text-muted-foreground text-base md:text-lg leading-relaxed">{c.body}</p>
              <ul className="mt-6 space-y-2.5">
                {c.points.map((pt) => (
                  <li key={pt} className="flex gap-3 text-sm md:text-base">
                    <span className="mt-2 w-2 h-2 rotate-45 bg-accent shrink-0" />
                    {pt}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="hidden lg:block">
          <div className="sticky top-0 h-screen flex items-center">
            <div className="w-full">
              <Frame url={flagship.chapters[active].url}>
                {flagship.chapters.map((c, i) => (
                  <div key={c.id} className="flag-media" data-active={active === i || undefined} data-past={i < active || undefined}>
                    <Media chapter={c} play={active === i} />
                  </div>
                ))}
              </Frame>
              <div className="mt-5 flex items-center gap-2" aria-hidden="true">
                {flagship.chapters.map((c, i) => (
                  <span key={c.id} className={`h-1 rounded-full transition-all duration-500 ${active === i ? "w-12 bg-accent" : "w-5 bg-border"}`} />
                ))}
                <span className="ml-auto font-mono text-[11px] text-muted-foreground tabular-nums">
                  {String(active + 1).padStart(2, "0")} / {String(flagship.chapters.length).padStart(2, "0")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 lg:mt-4">
        <p className="reveal flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
          <span className="h-px w-8 bg-accent" /> Under the hood
        </p>
        <h3 className="reveal mt-4 font-wide font-bold tracking-tight text-2xl sm:text-3xl md:text-[2.5rem] leading-[1.08]">Engineering decisions I'd defend</h3>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {flagship.engineering.map((e, i) => (
            <div key={e.title} onPointerMove={trackSpot} className="spot reveal rounded-3xl border border-border bg-card p-6 md:p-7" style={{ "--reveal-delay": `${(i % 3) * 90}ms` } as React.CSSProperties}>
              <span className="font-mono text-[11px] font-bold text-accent tabular-nums">E{i + 1}</span>
              <h4 className="mt-3 font-wide font-bold text-lg leading-snug">{e.title}</h4>
              <p className="mt-2.5 text-muted-foreground leading-relaxed">{e.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
