import { ArrowUpRight } from "lucide-react"
import { projects, type Project } from "@/data/portfolio"
import { SectionHeader } from "./SectionHeader"
import { accentBg, accentText, accentVar, trackSpot } from "./lib"

function Card({ project, index }: { project: Project; index: number }) {
  const body = (
    <>
      <div className="flex items-start gap-4">
        {project.logo ? (
          <img src={project.logo} alt="" width={56} height={56} loading="lazy" className="w-14 h-14 rounded-2xl bg-white object-contain p-1 shrink-0 transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-4deg]" />
        ) : (
          <span className={`w-14 h-14 rounded-2xl ${accentBg[project.accent]} text-ink font-wide font-black text-2xl flex items-center justify-center shrink-0 transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-4deg]`}>
            {project.name[0]}
          </span>
        )}
        <div className="min-w-0 pt-0.5">
          <p className={`font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] ${accentText[project.accent]}`}>{project.tag}</p>
          <h3 className="font-wide font-bold text-xl md:text-2xl mt-1 truncate">{project.name}</h3>
        </div>
        <span className="ml-auto font-wide font-black text-4xl md:text-5xl text-outline select-none" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
      </div>

      <p className="mt-5 text-muted-foreground leading-relaxed">{project.description}</p>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <span className="inline-flex items-center gap-2.5 font-semibold text-sm">
          <span className={`w-2 h-2 rotate-45 ${accentBg[project.accent]}`} />
          {project.metric}
        </span>
        {project.href && (
          <span className={`inline-flex items-center gap-1 font-mono text-xs font-bold shrink-0 ${accentText[project.accent]}`}>
            {project.linkLabel}
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        )}
      </div>

      <ul className="mt-5 flex flex-wrap gap-1.5">
        {project.tech.map((t) => (
          <li key={t} className="rounded-full border border-border bg-secondary px-2.5 py-1 font-mono text-[10.5px]">{t}</li>
        ))}
      </ul>
    </>
  )

  const className = "spot group reveal block h-full min-w-0 rounded-3xl border border-border bg-card p-6 md:p-8 transition-transform duration-300 hover:-translate-y-1.5"
  const style = { "--spot": accentVar[project.accent], "--reveal-delay": `${(index % 2) * 90}ms` } as React.CSSProperties

  return project.href ? (
    <a href={project.href} target="_blank" rel="noopener noreferrer" onPointerMove={trackSpot} className={className} style={style}>{body}</a>
  ) : (
    <div onPointerMove={trackSpot} className={className} style={style}>{body}</div>
  )
}

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 max-w-7xl mx-auto px-6 md:px-10 py-14 md:py-20">
      <SectionHeader index="02" title="Shipped" jp="作品">
        Real products with real users. Not a folder of tutorial clones.
      </SectionHeader>
      <div className="grid md:grid-cols-2 gap-4 md:gap-5">
        {projects.map((p, i) => <Card key={p.id} project={p} index={i} />)}
      </div>
    </section>
  )
}
