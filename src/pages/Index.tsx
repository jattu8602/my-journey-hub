import { useEffect } from "react"
import { useLenis } from "@/hooks/useLenis"
import { useScrollProgress } from "@/hooks/useScrollProgress"
import { Dock } from "@/components/Dock"
import { Hero } from "@/components/home/Hero"
import { Marquee } from "@/components/home/Marquee"
import { About } from "@/components/home/About"
import { Projects } from "@/components/home/Projects"
import { Journey } from "@/components/home/Journey"
import { Honors } from "@/components/home/Honors"
import { Loadout } from "@/components/home/Loadout"
import { Writing } from "@/components/home/Writing"
import { Credentials } from "@/components/home/Credentials"
import { Contact } from "@/components/home/Contact"

export default function Index() {
  useLenis()
  const scrollProgress = useScrollProgress()

  useEffect(() => {
    // Reveal-on-scroll for every `.reveal` element on the page.
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in")
          io.unobserve(e.target)
        }
      }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    )
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el))

    // Deep links such as /#journey (the old /experience and /certification routes redirect here).
    const hash = window.location.hash
    let timer: ReturnType<typeof setTimeout> | undefined
    if (hash) {
      timer = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" }), 120)
    }
    return () => {
      io.disconnect()
      if (timer) clearTimeout(timer)
    }
  }, [])

  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground font-body antialiased selection:bg-accent selection:text-ink">
      <div className="fixed top-0 inset-x-0 h-0.5 z-50 bg-border/60" aria-hidden="true">
        <div className="h-full bg-gradient-to-r from-accent to-hot origin-left" style={{ transform: `scaleX(${scrollProgress})` }} />
      </div>

      <main>
        <Hero />
        <Marquee />
        <About />
        <Projects />
        <Journey />
        <Honors />
        <Loadout />
        <Writing />
        <Credentials />
        <Contact />
      </main>

      <Dock />
    </div>
  )
}
