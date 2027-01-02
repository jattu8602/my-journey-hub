import { useEffect, useRef, useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { SiGoogleplay } from "react-icons/si"
import { flagship } from "@/data/portfolio"
import { Slab, Wave, Waves, toneOrder, tones } from "@/components/ol/bits"
import { SectionHeader } from "./SectionHeader"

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
    return <video ref={video} src={chapter.video} poster={chapter.media} muted loop playsInline preload="none" className="h-full w-full object-cover object-top" />
  }
  return <img src={chapter.media} alt={`Outlawed: ${chapter.kicker}`} width={1200} height={750} loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
}

function Frame({ url, children }: { url: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-tile border border-line bg-card shadow-[0_40px_90px_-44px_hsl(var(--ink)/0.55)]">
      <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-tang" /><span className="h-2.5 w-2.5 rounded-full bg-sun" /><span className="h-2.5 w-2.5 rounded-full bg-leaf" />
        </span>
        <span className="flex-1 truncate rounded-full bg-paper2 px-3 py-1 font-mono text-[10.5px] text-ink2">{url}</span>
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
    <section id="flagship" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-14 md:px-10 md:py-20">
      <SectionHeader index="02" label="Flagship" dots="text-grape-2" title={<>Outlawed <Slab animate>2.0</Slab></>}>{flagship.lead}</SectionHeader>

      {/* the purple card */}
      <div className="tile reveal bg-grape p-6 text-cream md:p-10">
        <Wave className="right-0 top-0 w-56 text-grape-2/60 md:w-72" />
        <Waves className="inset-x-0 bottom-0 h-24 w-full text-grape-3" />
        <div className="flex flex-wrap items-center gap-3">
          <span className="tag bg-sun text-night">Solo build · design to deploy</span>
          <span className="tag bg-cream/15 text-cream">Web + Android</span>
        </div>
        <dl className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {flagship.facts.map((f, i) => (
            <div key={f.label} className="reveal rounded-[1.25rem] bg-cream/10 px-4 py-4 backdrop-blur-sm md:px-5 md:py-5" style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}>
              <dt className="sr-only">{f.label}</dt>
              <dd className="font-display text-4xl font-black leading-none text-sun tabular-nums md:text-5xl">{f.value}</dd>
              <dd className="mt-2 text-[13px] font-semibold leading-snug text-cream/85" aria-hidden="true">{f.label}</dd>
            </div>
          ))}
        </dl>
        <div className="relative mt-7 flex flex-wrap items-center gap-3">
          <a href={flagship.href} target="_blank" rel="noopener noreferrer" data-magnetic data-cursor="Visit" className="btn btn-sun group">
            outlawed.live <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <a href={flagship.playStore} target="_blank" rel="noopener noreferrer" className="btn border-[1.5px] border-cream/40 text-cream hover:border-cream hover:bg-cream/10">
            <SiGoogleplay className="h-4 w-4" /> Android app
          </a>
        </div>
      </div>

      <div className="mt-6 lg:mt-0 lg:grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-12">
        <ol>
          {flagship.chapters.map((c, i) => (
            <li
              key={c.id}
              ref={(el) => (chapters.current[i] = el)}
              data-index={i}
              className="flag-chapter flex flex-col justify-center py-10 lg:min-h-[86vh] lg:py-0"
              data-active={active === i || undefined}
            >
              <div className="reveal mb-6 lg:hidden">
                <Frame url={c.url}><Media chapter={c} play={active === i} /></Frame>
              </div>
              <p className="flex items-center gap-3">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-t-yellow font-mono text-[11px] font-bold text-a-amber tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span className="dotline w-9 text-grape-2" aria-hidden="true" />
                <span className="eyebrow text-a-purple">{c.kicker}</span>
              </p>
              <h3 className="mt-4 font-display text-2xl font-extrabold leading-[1.1] sm:text-3xl md:text-[2.3rem]">{c.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-ink2 md:text-lg">{c.body}</p>
              <ul className="mt-5 space-y-2.5">
                {c.points.map((pt) => (
                  <li key={pt} className="flex gap-3 text-sm md:text-base">
                    <span className="mt-[0.5em] h-2 w-2 shrink-0 rounded-full bg-sun ring-2 ring-sun/30" />
                    {pt}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="hidden lg:block">
          <div className="sticky top-14 flex h-[calc(100vh-3.5rem)] items-center">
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
                  <span key={c.id} className={`h-1.5 rounded-full transition-all duration-500 ${active === i ? "w-12 bg-grape-2" : "w-5 bg-line"}`} />
                ))}
                <span className="ml-auto font-mono text-[11px] text-ink2 tabular-nums">
                  {String(active + 1).padStart(2, "0")} / {String(flagship.chapters.length).padStart(2, "0")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 lg:mt-4">
        <p className="reveal eyebrow flex items-center gap-3 text-a-purple">
          <span className="dotline w-9 text-grape-2" aria-hidden="true" /> Under the hood
        </p>
        <h3 className="reveal mt-4 font-display text-2xl font-extrabold leading-[1.1] sm:text-3xl md:text-[2.3rem]">
          Engineering decisions I'd <Slab animate>defend</Slab>
        </h3>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
          {flagship.engineering.map((e, i) => {
            const t = tones[toneOrder[i % toneOrder.length]]
            return (
              <div key={e.title} className={`tile reveal lift ${t.tile} p-6 md:p-7`} style={{ "--reveal-delay": `${(i % 3) * 90}ms` } as React.CSSProperties}>
                <Wave className={`right-0 top-0 w-24 ${t.blob}`} />
                <span className={`tag bg-paper/70 tabular-nums ${t.text}`}>E{i + 1}</span>
                <h4 className="mt-4 font-display text-lg font-extrabold leading-snug">{e.title}</h4>
                <p className="mt-2 leading-relaxed text-ink2">{e.text}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
