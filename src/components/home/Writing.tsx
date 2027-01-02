import { Link } from "react-router-dom"
import { ArrowUpRight } from "lucide-react"
import { posts } from "@/data/portfolio"
import { Slab, toneOrder, tones } from "@/components/ol/bits"
import { SectionHeader } from "./SectionHeader"

export function Writing() {
  return (
    <section id="writing" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-14 md:px-10 md:py-20">
      <SectionHeader index="07" label="Writing" dots="text-leaf" title={<>Field <Slab animate>notes</Slab></>}>
        Long-form write-ups on the things I had to understand properly before I could build with them.
      </SectionHeader>

      <ul className="reveal space-y-2.5">
        {posts.map((p, i) => {
          const t = tones[toneOrder[i % toneOrder.length]]
          return (
            <li key={p.slug}>
              <Link to={`/blog/${p.slug}`} data-cursor="Read" className="card-ol group flex items-center gap-4 px-4 py-4 transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-ink/30 md:gap-6 md:px-6 md:py-5">
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full font-mono text-xs font-bold tabular-nums ${t.tile} ${t.text}`}>{String(i + 1).padStart(2, "0")}</span>
                <span className="min-w-0 flex-1 font-display text-lg font-extrabold leading-snug sm:text-xl md:text-2xl">{p.title}</span>
                <span className="hidden gap-1.5 md:flex">
                  {p.tags.map((tag) => <span key={tag} className="chip">{tag}</span>)}
                </span>
                <span className="hidden shrink-0 font-mono text-xs text-ink2 sm:block">{p.readTime}</span>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ink/25 transition-all duration-300 group-hover:rotate-45 group-hover:border-grape group-hover:bg-grape group-hover:text-cream">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            </li>
          )
        })}
      </ul>

      <Link to="/blogs" className="reveal btn btn-ghost group mt-8">
        Read all posts
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </Link>
    </section>
  )
}
