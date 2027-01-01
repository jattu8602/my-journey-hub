import { marquee } from "@/data/portfolio"

function Row({ reverse = false }: { reverse?: boolean }) {
  // Content is doubled so the -50% translate loops seamlessly.
  const items = [...marquee, ...marquee]
  return (
    <div className="flex overflow-hidden" aria-hidden="true">
      <div className={`flex shrink-0 items-center animate-marquee ${reverse ? "[animation-direction:reverse]" : ""}`}>
        {items.map((item, i) => (
          <span key={i} className="flex items-center font-wide font-black uppercase text-xl sm:text-2xl md:text-3xl px-5">
            {item}
            <span className="ml-10 w-2.5 h-2.5 rotate-45 bg-current opacity-60" />
          </span>
        ))}
      </div>
    </div>
  )
}

export function Marquee() {
  return (
    <div className="relative py-6 -my-2 overflow-hidden">
      <div className="-rotate-1 scale-[1.03] bg-accent text-ink py-3.5">
        <Row />
      </div>
      <div className="rotate-1 scale-[1.03] -mt-1 border-y border-border bg-card text-foreground/70 py-3.5">
        <Row reverse />
      </div>
    </div>
  )
}
