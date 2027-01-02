import { Fragment, useEffect, useRef, useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { projects, type Project } from "@/data/portfolio"
import { SectionHeader } from "./SectionHeader"
import { Slab, Wave, tones } from "@/components/ol/bits"
import { accentTone, accentVars } from "./lib"

/** Screenshot of the live product, or a generated poster for projects that have no public site. */
function Preview({ project, className = "" }: { project: Project; className?: string }) {
  if (project.shot) {
    return <img src={project.shot} alt="" width={960} height={600} loading="lazy" decoding="async" className={`h-full w-full object-cover object-top ${className}`} />
  }
  const t = tones[accentTone[project.accent]]
  return (
    <div className={`tile h-full w-full rounded-none ${t.tile} ${className}`}>
      <Wave className={`right-0 top-0 w-2/3 ${t.blob}`} />
      <span className={`absolute -bottom-8 -right-2 select-none font-display text-[10rem] font-black leading-none opacity-20 ${t.text}`}>{project.name[0]}</span>
      <div className="absolute inset-0 flex flex-col justify-between p-6">
        <span className={`tag w-fit bg-paper/70 ${t.text}`}>{project.tag}</span>
        <p className="font-display text-3xl font-black leading-[0.98] text-ink">{project.name}</p>
      </div>
    </div>
  )
}

function Row({ project, index, onEnter }: { project: Project; index: number; onEnter: (i: number) => void }) {
  const t = tones[accentTone[project.accent]]
  const body = (
    <>
      <div className="flex items-center gap-4 px-3 py-5 md:gap-6 md:px-5 md:py-6">
        <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full font-mono text-xs font-bold tabular-nums ${t.tile} ${t.text}`}>{String(index + 1).padStart(2, "0")}</span>
        <h3 className="proj-name min-w-0 flex-1 font-display font-black leading-[1.04] text-[clamp(1.55rem,4.4vw,3.1rem)]">{project.name}</h3>
        <div className="hidden shrink-0 text-right md:block">
          <span className={`tag ${t.tile} ${t.text}`}>{project.tag}</span>
          <p className="mt-1.5 text-[13px] font-semibold text-ink2">{project.role ?? project.metric}</p>
        </div>
        {project.href && (
          <span className="proj-arrow flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/25 md:h-12 md:w-12">
            <ArrowUpRight className="h-5 w-5" />
          </span>
        )}
      </div>

      <div className="proj-body">
        <div className="min-h-0 overflow-hidden">
          <div className="grid gap-5 px-3 pb-6 md:px-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:pl-[4.75rem]">
            <div className="proj-inline-shot aspect-[16/10] overflow-hidden rounded-2xl border border-line">
              <Preview project={project} />
            </div>
            <div className="min-w-0">
              <span className={`tag md:hidden ${t.tile} ${t.text}`}>{project.tag}</span>
              {project.role && <p className="tag mb-2 ml-2 border border-ink/25 md:ml-0">{project.role}</p>}
              <p className="mt-2 max-w-2xl leading-relaxed text-ink2 md:mt-0">{project.description}</p>
              <p className="mt-3 inline-flex items-center gap-2.5 text-sm font-bold md:hidden">
                <span className={`h-2 w-2 rounded-full ${t.dot}`} />
                {project.metric}
              </p>
            </div>
            <ul className="flex flex-wrap gap-1.5 lg:max-w-xs lg:justify-end">
              {project.tech.map((tech) => <li key={tech} className="chip bg-paper/80">{tech}</li>)}
              {project.href && <li className="chip bg-grape text-cream dark:bg-grape-2">{project.linkLabel}</li>}
            </ul>
          </div>
        </div>
      </div>
    </>
  )

  const shared = {
    className: "proj-row group",
    style: { "--row-tint": accentVars[project.accent].tint, "--row-text": accentVars[project.accent].text } as React.CSSProperties,
    onPointerEnter: () => onEnter(index),
    onFocus: () => onEnter(index),
  }

  return (
    <li className="reveal border-t border-dashed border-line first:border-t-0" style={{ "--reveal-delay": `${Math.min(index, 4) * 60}ms` } as React.CSSProperties}>
      {project.href ? (
        <a href={project.href} target="_blank" rel="noopener noreferrer" data-cursor="Open" {...shared}>{body}</a>
      ) : (
        <div tabIndex={0} {...shared}>{body}</div>
      )}
    </li>
  )
}

export function Projects() {
  const list = useRef<HTMLUListElement>(null)
  const float = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [shown, setShown] = useState(false)

  // The preview card chases the pointer and leans into the direction of travel.
  useEffect(() => {
    const area = list.current
    const card = float.current
    if (!area || !card) return
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return
    let x = 0, y = 0, tx = 0, ty = 0, frame = 0, placed = false

    const loop = () => {
      const dx = tx - x
      x += dx * 0.14
      y += (ty - y) * 0.14
      const tilt = Math.max(-10, Math.min(10, dx * 0.08))
      card.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${tilt}deg)`
      frame = requestAnimationFrame(loop)
    }
    const onMove = (e: PointerEvent) => {
      const r = area.getBoundingClientRect()
      const cw = card.offsetWidth
      const ch = card.offsetHeight
      // Float above the pointer so the card covers the dimmed rows, never the one being read.
      const px = e.clientX - r.left
      const above = e.clientY - r.top - ch - 30
      const roomAbove = above >= 12 - r.top
      // With no room above (first rows near the top of the screen) it moves beside the pointer.
      tx = Math.max(0, Math.min(r.width - cw, roomAbove ? px - cw * 0.3 : px + 90))
      ty = roomAbove ? above : e.clientY - r.top - ch * 0.35
      if (!placed) {
        placed = true
        x = tx
        y = ty
      }
    }
    const onEnter = () => {
      setShown(true)
      if (!frame) frame = requestAnimationFrame(loop)
    }
    const onLeave = () => {
      setShown(false)
      placed = false
      cancelAnimationFrame(frame)
      frame = 0
    }
    area.addEventListener("pointermove", onMove)
    area.addEventListener("pointerenter", onEnter)
    area.addEventListener("pointerleave", onLeave)
    return () => {
      cancelAnimationFrame(frame)
      area.removeEventListener("pointermove", onMove)
      area.removeEventListener("pointerenter", onEnter)
      area.removeEventListener("pointerleave", onLeave)
    }
  }, [])

  const built = projects.filter((p) => !p.role)

  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-14 md:px-10 md:py-20">
      <SectionHeader index="03" label="More builds" dots="text-leaf" title={<>More things I've <Slab animate>shipped</Slab></>}>
        Products I built myself first, then the teams I have worked with as an intern.
      </SectionHeader>

      <div className="relative">
        <ul ref={list} className="proj-list">
          {projects.map((p, i) => (
            <Fragment key={p.id}>
              {i === 0 && <li className="eyebrow px-3 pb-2 text-a-purple md:px-5" aria-hidden="true">Built by me</li>}
              {i === built.length && (
                <li className="eyebrow mt-8 flex items-center gap-3 px-3 pb-2 text-a-orange md:px-5" aria-hidden="true">
                  Worked with <span className="dotline w-10" /> intern, part-time
                </li>
              )}
              <Row project={p} index={i} onEnter={setActive} />
            </Fragment>
          ))}
        </ul>

        <div ref={float} className="proj-float" data-shown={shown || undefined} aria-hidden="true">
          <div className="proj-float-card">
            {projects.map((p, i) => (
              <div key={p.id} className="proj-float-item" data-active={i === active || undefined}>
                <Preview project={p} />
              </div>
            ))}
            <span className="tag absolute left-3 top-3 z-10 bg-night/85 text-cream backdrop-blur">
              {String(active + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
