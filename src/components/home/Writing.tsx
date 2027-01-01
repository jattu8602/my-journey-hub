import { Link } from "react-router-dom"
import { ArrowUpRight } from "lucide-react"
import { posts } from "@/data/portfolio"
import { SectionHeader } from "./SectionHeader"

export function Writing() {
  return (
    <section id="writing" className="scroll-mt-24 max-w-7xl mx-auto px-6 md:px-10 py-14 md:py-20">
      <SectionHeader index="07" title="Field notes" jp="記録">
        Long-form write-ups on the things I had to understand properly before I could build with them.
      </SectionHeader>

      <ul className="reveal border-t border-border">
        {posts.map((p, i) => (
          <li key={p.slug} className="border-b border-border">
            <Link to={`/blog/${p.slug}`} data-cursor="Read" className="group flex items-center gap-4 md:gap-8 py-5 md:py-6 transition-[padding] duration-300 hover:px-3 md:hover:px-5">
              <span className="font-mono text-xs text-muted-foreground tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-wide font-bold text-lg sm:text-xl md:text-2xl flex-1 min-w-0 transition-colors group-hover:text-accent">{p.title}</span>
              <span className="hidden md:flex gap-1.5">
                {p.tags.map((t) => <span key={t} className="rounded-full border border-border px-2.5 py-0.5 font-mono text-[10.5px] text-muted-foreground">{t}</span>)}
              </span>
              <span className="hidden sm:block font-mono text-xs text-muted-foreground shrink-0">{p.readTime}</span>
              <ArrowUpRight className="w-5 h-5 shrink-0 text-muted-foreground transition-all group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </li>
        ))}
      </ul>

      <Link to="/blogs" className="reveal group mt-8 inline-flex items-center gap-2 font-mono text-sm font-bold text-accent">
        Read all posts
        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
    </section>
  )
}
