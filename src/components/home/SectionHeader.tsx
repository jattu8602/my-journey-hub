import type { ReactNode } from "react"
import { Jugnu } from "@/components/ol/Jugnu"

/**
 * Section opener: a lavender bar with the section number, a marching dotted line and Jugnu flying
 * along it, then the headline. Pass the highlighted word of the headline wrapped in <Slab animate>.
 */
export function SectionHeader({ index, label, title, children, dots = "text-tang" }: { index: string; label: string; title: ReactNode; children?: ReactNode; dots?: string }) {
  return (
    <div className="reveal mb-9 md:mb-12">
      <div className="flex items-center gap-3 rounded-full bg-lav py-1.5 pl-1.5 pr-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-paper font-mono text-xs font-bold tabular-nums">{index}</span>
        <span className="shrink-0 font-display text-[15px] font-bold">{label}</span>
        <span className={`dotline min-w-6 flex-1 ${dots}`} aria-hidden="true" />
        <span className="j-fly shrink-0" aria-hidden="true"><Jugnu float={false} shadow={false} className="h-9 w-auto" /></span>
      </div>
      <h2 className="mt-7 font-display font-black leading-[1.05] text-[clamp(2rem,5.4vw,3.6rem)]">{title}</h2>
      {children && <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink2 md:text-lg">{children}</p>}
    </div>
  )
}
