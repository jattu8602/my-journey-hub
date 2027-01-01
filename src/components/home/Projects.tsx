import { useEffect, useRef, useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { projects, type Project } from "@/data/portfolio"
import { SectionHeader } from "./SectionHeader"
import { accentBg, accentText, accentVar } from "./lib"

/** Screenshot of the live product, or a generated poster for projects that have no public site. */
function Preview({ project, className = "" }: { project: Project; className?: string }) {
  if (project.shot) {
    return <img src={project.shot} alt="" width={960} height={600} loading="lazy" decoding="async" className={`w-full h-full object-cover object-top ${className}`} />
  }
  return (
    <div className={`relative w-full h-full overflow-hidden ${accentBg[project.accent]} ${className}`}>
      <div className="absolute inset-0 bg-halftone opacity-25 [mask-image:linear-gradient(120deg,transparent_20%,black)]" />
      <span className="absolute -right-3 -bottom-10 font-wide font-black leading-none text-[11rem] text-ink/15 select-none">{project.name[0]}</span>
      <div className="absolute inset-0 p-6 flex flex-col justify-between text-ink">
        <span className="font-jp text-sm tracking-[0.2em]">{project.jp}</span>
        <div>
          <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] opacity-70">{project.tag}</p>
          <p className="mt-1 font-wide font-black uppercase text-3xl leading-[0.95]">{project.name}</p>
        </div>
      </div>
    </div>
  )
}

function Row({ project, index, onEnter }: { project: Project; index: number; onEnter: (i: number) => void }) {
  const body = (
    <>
      <div className="flex items-center gap-4 md:gap-7 py-6 md:py-7">
        <span className={`font-mono text-xs font-bold tabular-nums ${accentText[project.accent]}`}>{String(index + 1).padStart(2, "0")}</span>
        <h3 className="proj-name min-w-0 flex-1 font-wide font-black uppercase tracking-tight leading-[1.02] text-[clamp(1.5rem,5.2vw,3.75rem)]">
          <span className="proj-name-ghost" aria-hidden="true">{project.name}</span>
          <span className="proj-name-fill">{project.name}</span>
        </h3>
        <div className="hidden md:block text-right shrink-0">
          <p className={`font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] ${accentText[project.accent]}`}>{project.tag}</p>
          <p className="mt-1 font-mono text-xs text-muted-foreground">{project.role ?? project.metric}</p>
        </div>
        {project.href && (
          <span className="proj-arrow shrink-0 flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full border border-border">
            <ArrowUpRight className="w-5 h-5" />
          </span>
        )}
      </div>

      <div className="proj-body">
        <div className="min-h-0 overflow-hidden">
          <div className="pb-7 grid gap-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:pl-11">
            <div className="proj-inline-shot aspect-[16/10] rounded-2xl overflow-hidden border border-border">
              <Preview project={project} />
            </div>
            <div className="min-w-0">
              <p className={`md:hidden font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] ${accentText[project.accent]}`}>{project.tag}</p>
              {project.role && <p className="mb-2 inline-block rounded-full border border-border px-2.5 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.12em]">{project.role}</p>}
              <p className="mt-2 md:mt-0 max-w-2xl text-muted-foreground leading-relaxed">{project.description}</p>
              <p className="md:hidden mt-3 inline-flex items-center gap-2.5 font-semibold text-sm">
                <span className={`w-2 h-2 rotate-45 ${accentBg[project.accent]}`} />
                {project.metric}
              </p>
            </div>
            <ul className="flex flex-wrap gap-1.5 lg:justify-end lg:max-w-xs">
              {project.tech.map((t) => (
                <li key={t} className="rounded-full border border-border bg-secondary px-2.5 py-1 font-mono text-[10.5px]">{t}</li>
              ))}
              {project.href && <li className={`rounded-full px-2.5 py-1 font-mono text-[10.5px] font-bold text-ink ${accentBg[project.accent]}`}>{project.linkLabel}</li>}
            </ul>
          </div>
        </div>
      </div>
    </>
  )

  const shared = {
    className: "proj-row group block border-t border-border last:border-b focus-visible:outline-none",
    style: { "--row": accentVar[project.accent] } as React.CSSProperties,
    onPointerEnter: () => onEnter(index),
    onFocus: () => onEnter(index),
  }

  return (
    <li className="reveal" style={{ "--reveal-delay": `${Math.min(index, 4) * 60}ms` } as React.CSSProperties}>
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

  return (
    <section id="projects" className="scroll-mt-24 max-w-7xl mx-auto px-6 md:px-10 py-14 md:py-20">
      <SectionHeader index="03" title="More work" jp="作品">
        Products I built myself first, then the teams I have worked with as an intern.
      </SectionHeader>

      <div className="relative">
        <ul ref={list} className="proj-list">
          {projects.map((p, i) => <Row key={p.id} project={p} index={i} onEnter={setActive} />)}
        </ul>

        <div ref={float} className="proj-float" data-shown={shown || undefined} aria-hidden="true">
          <div className="proj-float-card">
            {projects.map((p, i) => (
              <div key={p.id} className="proj-float-item" data-active={i === active || undefined}>
                <Preview project={p} />
              </div>
            ))}
            <span className="absolute left-3 top-3 rounded-full bg-foreground/85 text-background font-mono text-[10px] font-bold px-2.5 py-1 backdrop-blur">
              {String(active + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
