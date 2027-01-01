import { useEffect, useState } from "react"
import { X } from "lucide-react"
import { certificates, type Cert } from "@/data/portfolio"
import { SectionHeader } from "./SectionHeader"

const tabs: { key: Cert["category"]; label: string }[] = [
  { key: "awards", label: "Awards & hackathons" },
  { key: "courses", label: "Courses" },
]

export function Credentials() {
  const [tab, setTab] = useState<Cert["category"]>("awards")
  const [open, setOpen] = useState<Cert | null>(null)
  const list = certificates.filter((c) => c.category === tab)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <section id="certifications" className="scroll-mt-24 max-w-7xl mx-auto px-6 md:px-10 py-14 md:py-20">
      <SectionHeader index="08" title="Receipts" jp="証明">
        The paperwork behind the claims. Tap any certificate to see it in full.
      </SectionHeader>

      <div className="reveal flex flex-wrap gap-2 mb-6" role="tablist" aria-label="Certificate categories">
        {tabs.map((t) => (
          <button
            key={t.key}
            role="tab"
            aria-selected={tab === t.key}
            onClick={() => setTab(t.key)}
            className={`rounded-full px-4 py-2 font-mono text-xs font-bold transition-colors ${tab === t.key ? "bg-accent text-ink" : "border border-border bg-card text-muted-foreground hover:text-foreground"}`}
          >
            {t.label} <span className="opacity-60">{certificates.filter((c) => c.category === t.key).length}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
        {list.map((cert) => (
          <button key={cert.id} onClick={() => setOpen(cert)} data-cursor="View" className="group text-left rounded-2xl border border-border bg-card overflow-hidden transition-all hover:-translate-y-1 hover:border-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
            <div className="aspect-[1.5/1] overflow-hidden bg-secondary">
              <img src={cert.image} alt="" loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="p-3.5">
              <h3 className="font-body font-semibold text-sm leading-snug line-clamp-2">{cert.title}</h3>
              <p className="mt-1 text-xs text-muted-foreground line-clamp-1">{cert.description}</p>
            </div>
          </button>
        ))}
      </div>

      {open && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in" onClick={() => setOpen(null)} role="dialog" aria-modal="true" aria-label={open.title} data-lenis-prevent>
          <div className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl border border-border bg-card p-5 md:p-6" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setOpen(null)} className="absolute top-4 right-4 p-2 rounded-full bg-secondary hover:bg-accent hover:text-ink transition-colors" aria-label="Close">
              <X className="w-4 h-4" />
            </button>
            <h3 className="font-wide font-bold text-lg pr-10">{open.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{open.description}</p>
            <img src={open.image} alt={open.title} className="mt-4 w-full h-auto max-h-[62vh] object-contain rounded-lg bg-secondary" />
          </div>
        </div>
      )}
    </section>
  )
}
