import { Trophy } from "lucide-react"
import { honors } from "@/data/portfolio"
import { Slab, Wave } from "@/components/ol/bits"
import { SectionHeader } from "./SectionHeader"

// Five solid tiles, like the one-liner sets on Outlawed. The colours are the same in both themes.
const looks = [
  { tile: "bg-grape text-cream", rank: "text-sun", sub: "text-cream/80", blob: "text-grape-2/70", pill: "bg-cream/15 text-cream" },
  { tile: "bg-sun text-night", rank: "text-night", sub: "text-night/75", blob: "text-sun-2/80", pill: "bg-night/10 text-night" },
  { tile: "bg-night text-cream ring-1 ring-cream/15", rank: "text-sun", sub: "text-cream/75", blob: "text-[#2a2338]", pill: "bg-cream/15 text-cream" },
  { tile: "bg-[#cdc1ee] text-night", rank: "text-grape", sub: "text-night/75", blob: "text-[#b9a9e6]", pill: "bg-night/10 text-night" },
  { tile: "bg-mint text-night", rank: "text-[#1f7a4f]", sub: "text-night/75", blob: "text-mint-2", pill: "bg-night/10 text-night" },
]

/**
 * Wins. On desktop the section pins and the tiles travel sideways as you scroll (driven by
 * scrollFx through data-pin-x); on smaller screens they stack.
 */
export function Honors() {
  return (
    <section id="honors" data-pin-x className="relative scroll-mt-20">
      <div className="py-14 md:py-20 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:overflow-hidden lg:pb-0 lg:pt-14">
        <div className="mx-auto w-full max-w-6xl px-5 md:px-10">
          <SectionHeader index="05" label="Wins" dots="text-sun-2" title={<>Hackathons, <Slab animate>on the board</Slab></>}>
            Hackathons are where I stress-test how fast I can go from idea to working product.
          </SectionHeader>
        </div>

        <ol data-pin-track className="flex flex-col gap-4 px-5 will-change-transform md:gap-5 md:px-10 lg:w-max lg:flex-row lg:pl-[max(2.5rem,calc((100%-72rem)/2+2.5rem))] lg:pr-[30%]">
          {honors.map((h, i) => {
            const k = looks[i % looks.length]
            return (
              <li key={h.title} className={`tile reveal group flex shrink-0 flex-col p-6 md:p-7 lg:h-[19rem] lg:w-[340px] ${k.tile}`} style={{ "--reveal-delay": `${i * 70}ms` } as React.CSSProperties}>
                <Wave className={`right-0 top-0 w-36 ${k.blob}`} />
                <div className="flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-cream text-night"><Trophy className="h-[18px] w-[18px]" /></span>
                  <span className={`tag ${k.pill}`}>{h.field}</span>
                </div>
                <p className={`mt-7 origin-left font-display text-5xl font-black leading-[0.95] transition-transform duration-500 group-hover:scale-105 lg:mt-auto ${k.rank}`}>{h.rank}</p>
                <h3 className="mt-3 font-display text-lg font-extrabold leading-snug">{h.title}</h3>
                <p className={`mt-1.5 text-[14.5px] leading-relaxed ${k.sub}`}>{h.detail}</p>
              </li>
            )
          })}
        </ol>

        <div className="mx-auto mt-8 hidden w-full max-w-6xl px-10 lg:block" aria-hidden="true">
          <div className="h-1.5 overflow-hidden rounded-full bg-line"><div className="pin-bar h-full origin-left rounded-full bg-gradient-to-r from-grape-2 to-sun" /></div>
        </div>
      </div>
    </section>
  )
}
