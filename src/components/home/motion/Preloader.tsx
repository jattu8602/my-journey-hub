import { useEffect, useRef, useState } from "react"
import { Chip } from "../Chip"
import { markBooted } from "./boot"

const log = ["mounting /projects", "flashing esp32 firmware", "warming up the halftone", "hydrating react", "ready."]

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
      <div className="preloader-slats preloader-slats-ink" aria-hidden="true">
        {Array.from({ length: 5 }, (_, i) => <span key={i} style={{ "--i": i } as React.CSSProperties} />)}
      </div>

      <div className="preloader-body">
        <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-[#9391a6]">
          <span>Nitesh Chourasiya</span>
          <span className="font-jp tracking-[0.3em]" aria-hidden="true">起動中</span>
        </div>

        <div className="flex flex-col items-center gap-5">
          <Chip className="w-24 h-24 sm:w-28 sm:h-28 animate-float drop-shadow-[0_10px_30px_rgba(255,138,31,0.45)]" />
          <p className="font-mono text-xs text-[#9391a6] h-4"><span className="text-[#ff8a1f]">&gt;</span> {line}</p>
        </div>

        <div>
          <div className="flex items-end justify-between">
            <span className="font-wide font-black leading-none text-[clamp(4rem,16vw,11rem)] text-[#f6f2ea] tabular-nums">{String(count).padStart(3, "0")}</span>
            <button type="button" onClick={() => skipRef.current()} className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#9391a6] hover:text-[#ff8a1f] transition-colors">
              Press Enter to skip
            </button>
          </div>
          <div className="mt-3 h-[3px] bg-[#2a2a3c] overflow-hidden">
            <div className="h-full bg-gradient-to-r from-[#ff8a1f] to-[#ff3d6e] origin-left" style={{ transform: `scaleX(${count / 100})` }} />
          </div>
        </div>
      </div>
    </div>
  )
}
