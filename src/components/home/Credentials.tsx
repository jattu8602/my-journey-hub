import { useEffect, useState } from "react"
import { X } from "lucide-react"
import { certificates, type Cert } from "@/data/portfolio"
import { Slab } from "@/components/ol/bits"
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
    <section id="certifications" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-14 md:px-10 md:py-20">
      <SectionHeader index="08" label="Receipts" dots="text-tang" title={<>The <Slab animate>paperwork</Slab></>}>
        The certificates behind the claims. Tap any of them to see it in full.
      </SectionHeader>

      <div className="reveal mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Certificate categories">
        {tabs.map((t) => (
          <button key={t.key} role="tab" aria-selected={tab === t.key} aria-pressed={tab === t.key} onClick={() => setTab(t.key)} className="skill-tab">
            {t.label} <span className="skill-tab-n">{certificates.filter((c) => c.category === t.key).length}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
        {list.map((cert) => (
          <button key={cert.id} onClick={() => setOpen(cert)} data-cursor="View" className="card-ol lift group overflow-hidden text-left">
            <div className="aspect-[1.5/1] overflow-hidden bg-paper2">
              <img src={cert.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="p-3.5">
              <h3 className="line-clamp-2 font-display text-[15px] font-bold leading-snug">{cert.title}</h3>
              <p className="mt-1 line-clamp-1 text-xs text-ink2">{cert.description}</p>
            </div>
          </button>
        ))}
      </div>

      {open && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-night/70 p-4 backdrop-blur-sm animate-fade-in" onClick={() => setOpen(null)} role="dialog" aria-modal="true" aria-label={open.title} data-lenis-prevent>
          <div className="card-ol relative max-h-[88vh] w-full max-w-3xl overflow-y-auto p-5 md:p-6" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setOpen(null)} className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-paper2 transition-colors hover:bg-grape hover:text-cream" aria-label="Close">
              <X className="h-4 w-4" />
            </button>
            <h3 className="pr-10 font-display text-xl font-extrabold">{open.title}</h3>
            <p className="mt-1 text-sm text-ink2">{open.description}</p>
            <img src={open.image} alt={open.title} className="mt-4 h-auto max-h-[62vh] w-full rounded-2xl bg-paper2 object-contain" />
          </div>
        </div>
      )}
    </section>
  )
}
