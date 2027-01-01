import { lazy, Suspense, useCallback, useEffect, useState } from "react"
import { useLenis } from "@/hooks/useLenis"
import { useScrollProgress } from "@/hooks/useScrollProgress"
import { Dock } from "@/components/Dock"
import { Hero } from "@/components/home/Hero"
import { Marquee } from "@/components/home/Marquee"
import { About } from "@/components/home/About"
import { Flagship } from "@/components/home/Flagship"
import { Projects } from "@/components/home/Projects"
import { Journey } from "@/components/home/Journey"
import { Honors } from "@/components/home/Honors"
import { Loadout } from "@/components/home/Loadout"
import { Writing } from "@/components/home/Writing"
import { Credentials } from "@/components/home/Credentials"
import { Contact } from "@/components/home/Contact"
import { Cursor } from "@/components/home/motion/Cursor"
import { Preloader } from "@/components/home/motion/Preloader"
import { shouldBoot } from "@/components/home/motion/boot"
import { initScrollFx } from "@/components/home/motion/scrollFx"

// The palette (and the dialog code it pulls in) is only downloaded the first time it is opened.
const CommandMenu = lazy(() => import("@/components/home/motion/CommandMenu"))

export default function Index() {
  useLenis()
  const scrollProgress = useScrollProgress()
  const [booting, setBooting] = useState(shouldBoot)
  const [ready, setReady] = useState(() => !booting)
  const [palette, setPalette] = useState<{ loaded: boolean; open: boolean }>({ loaded: false, open: false })

  const reveal = useCallback(() => setReady(true), [])
  const finishBoot = useCallback(() => setBooting(false), [])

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
    const stopScrollFx = initScrollFx()

    // Deep links such as /#journey (the old /experience and /certification routes redirect here).
    const hash = window.location.hash
    let timer: ReturnType<typeof setTimeout> | undefined
    if (hash) {
      timer = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" }), 120)
    }
    return () => {
      io.disconnect()
      stopScrollFx()
      if (timer) clearTimeout(timer)
    }
  }, [])

  useEffect(() => {
    const open = () => setPalette({ loaded: true, open: true })
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setPalette((p) => ({ loaded: true, open: !p.open }))
      }
    }
    window.addEventListener("keydown", onKey)
    window.addEventListener("open-command", open)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("open-command", open)
    }
  }, [])

  return (
    <div className={`min-h-screen overflow-x-clip bg-background text-foreground font-body antialiased selection:bg-accent selection:text-ink ${ready ? "is-ready" : ""}`}>
      {booting && <Preloader onReveal={reveal} onDone={finishBoot} />}

      <div className="fixed top-0 inset-x-0 h-0.5 z-50 bg-border/60" aria-hidden="true">
        <div className="h-full bg-gradient-to-r from-accent to-hot origin-left" style={{ transform: `scaleX(${scrollProgress})` }} />
      </div>

      <main>
        <Hero />
        <Marquee />
        <About />
        <Flagship />
        <Projects />
        <Journey />
        <Honors />
        <Loadout />
        <Writing />
        <Credentials />
        <Contact />
      </main>

      <Dock />
      <Cursor />
      {palette.loaded && (
        <Suspense fallback={null}>
          <CommandMenu open={palette.open} onOpenChange={(open) => setPalette({ loaded: true, open })} />
        </Suspense>
      )}
    </div>
  )
}
