import { useEffect, useRef, useState } from "react"
import { Jugnu } from "@/components/ol/Jugnu"
import { LogoMark } from "@/components/ol/bits"
import { markBooted } from "./boot"

const log = ["waking Jugnu up", "charging the lantern", "flashing esp32 firmware", "hydrating react", "ready."]

/**
 * Boot screen: the mascot, a counter that runs to 100 while fonts load, then the screen splits
 * into slats that lift away to uncover the page. `onReveal` fires as the slats start moving so the
 * hero can begin its own entrance underneath.
 */
export function Preloader({ onReveal, onDone }: { onReveal: () => void; onDone: () => void }) {
  const [count, setCount] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const skipRef = useRef<() => void>(() => {})

  useEffect(() => {
    let frame = 0
    let fontsReady = false
    let finished = false
    const timers: ReturnType<typeof setTimeout>[] = []
    const start = performance.now()
    document.fonts?.ready.then(() => (fontsReady = true)).catch(() => (fontsReady = true))
    // Never wait on fonts for more than three seconds.
    timers.push(setTimeout(() => (fontsReady = true), 3000))

    const finish = () => {
      if (finished) return
      finished = true
      markBooted()
      setLeaving(true)
      onReveal()
      timers.push(setTimeout(onDone, 1250))
    }

    skipRef.current = finish

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 1700)
      const eased = 1 - Math.pow(1 - t, 3)
      // Hold at 92 until the fonts are in, so the page never appears with fallback type.
      const value = Math.round(eased * (fontsReady ? 100 : 92))
      setCount(value)
      if (value >= 100) {
        timers.push(setTimeout(finish, 260))
        return
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)

    const skip = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") finish()
    }
    window.addEventListener("keydown", skip)
    return () => {
      cancelAnimationFrame(frame)
      timers.forEach(clearTimeout)
      window.removeEventListener("keydown", skip)
    }
  }, [onReveal, onDone])

  const line = log[Math.min(log.length - 1, Math.floor((count / 100) * log.length))]

  return (
    <div className="preloader" data-leaving={leaving || undefined} data-lenis-prevent role="status" aria-label="Loading portfolio">
      <div className="preloader-slats" aria-hidden="true">
        {Array.from({ length: 5 }, (_, i) => <span key={i} style={{ "--i": i } as React.CSSProperties} />)}
      </div>
      <div className="preloader-slats preloader-slats-top" aria-hidden="true">
        {Array.from({ length: 5 }, (_, i) => <span key={i} style={{ "--i": i } as React.CSSProperties} />)}
      </div>

      <div className="preloader-body">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2.5 font-display text-xl font-black tracking-tight"><LogoMark /> NITESH</span>
          <span className="rounded-full bg-[#1b1626] px-3.5 py-2 font-display text-[13px] font-bold text-[#fdfbf6]">Portfolio</span>
        </div>

        <div className="flex flex-col items-center gap-4">
          <Jugnu wave className="h-36 w-auto sm:h-44" />
          <p className="h-5 font-mono text-xs text-[#575064]"><span className="font-bold text-[#5a2f8f]">&gt;</span> {line}</p>
        </div>

        <div>
          <div className="flex items-end justify-between">
            <span className="font-display font-black leading-none tabular-nums text-[clamp(4rem,15vw,10rem)]">
              {count}<span className="ml-1 inline-block rounded-[0.18em] bg-[#1b1626] px-[0.18em] text-[0.42em] leading-[1.3] text-[#ffc53d] align-[0.5em] -rotate-3">%</span>
            </span>
            <button type="button" onClick={() => skipRef.current()} className="mb-3 rounded-full border-[1.5px] border-[#1b1626]/30 px-4 py-2 font-display text-[13px] font-bold transition-colors hover:border-[#1b1626]">
              Press Enter to skip
            </button>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#1b1626]/15">
            <div className="h-full origin-left rounded-full bg-[#5a2f8f]" style={{ transform: `scaleX(${count / 100})` }} />
          </div>
        </div>
      </div>
    </div>
  )
}
