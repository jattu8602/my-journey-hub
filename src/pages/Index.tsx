import { useCallback, useEffect, useState } from "react"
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
import { Preloader } from "@/components/home/motion/Preloader"
import { shouldBoot } from "@/components/home/motion/boot"
import { initScrollFx } from "@/components/home/motion/scrollFx"
import { useReveal } from "@/hooks/useReveal"

export default function Index() {
  const [booting, setBooting] = useState(shouldBoot)
  const [ready, setReady] = useState(() => !booting)

  const reveal = useCallback(() => setReady(true), [])
  const finishBoot = useCallback(() => setBooting(false), [])

  useReveal()

  useEffect(() => {
    const stopScrollFx = initScrollFx()
    // Deep links such as /#journey (the old /experience and /certification routes redirect here).
    const hash = window.location.hash
    let timer: ReturnType<typeof setTimeout> | undefined
    if (hash) {
      timer = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" }), 120)
    }
    return () => {
      stopScrollFx()
      if (timer) clearTimeout(timer)
    }
  }, [])

  return (
    <div className={`selection:bg-sun selection:text-night ${ready ? "is-ready" : ""}`}>
      {booting && <Preloader onReveal={reveal} onDone={finishBoot} />}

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
    </div>
  )
}
