import { useEffect, useRef, useState } from "react"
import type { Accent } from "@/data/portfolio"
import type { Tone } from "@/components/ol/bits"

/** Each project or award accent maps onto one of the theme's tinted tones. */
export const accentTone: Record<Accent, Tone> = { orange: "peach", cyan: "mint", hot: "blue", violet: "lav", amber: "yellow" }
export const accentVars: Record<Accent, { tint: string; text: string }> = {
  orange: { tint: "var(--t-peach)", text: "var(--a-orange)" },
  cyan: { tint: "var(--t-mint)", text: "var(--a-green)" },
  hot: { tint: "var(--t-blue)", text: "var(--a-blue)" },
  violet: { tint: "var(--t-lav)", text: "var(--a-purple)" },
  amber: { tint: "var(--t-yellow)", text: "var(--a-amber)" },
}

/** True once the element has scrolled into view (stays true). */
export function useInView<T extends Element>(threshold = 0.3) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true)
        io.disconnect()
      }
    }, { threshold })
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return { ref, inView }
}

/** Counts from 0 to `target` with an ease-out once `run` turns true. */
export function useCountUp(target: number, run: boolean, duration = 1400) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!run) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(target)
      return
    }
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      setValue(Math.round(target * (1 - Math.pow(1 - t, 3))))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target, run, duration])
  return value
}

/** Types each phrase, holds, deletes, and moves to the next. */
export function useTypewriter(phrases: string[]) {
  const [text, setText] = useState(phrases[0])
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let i = 0
    let n = phrases[0].length
    let phase: "hold" | "delete" | "type" = "hold"
    let timer: ReturnType<typeof setTimeout>
    const step = () => {
      if (phase === "hold") {
        phase = "delete"
        timer = setTimeout(step, 2200)
      } else if (phase === "delete") {
        n -= 1
        setText(phrases[i].slice(0, n))
        if (n === 0) {
          i = (i + 1) % phrases.length
          phase = "type"
          timer = setTimeout(step, 300)
        } else {
          timer = setTimeout(step, 28)
        }
      } else {
        n += 1
        setText(phrases[i].slice(0, n))
        if (n === phrases[i].length) phase = "hold"
        timer = setTimeout(step, 55)
      }
    }
    step()
    return () => clearTimeout(timer)
  }, [phrases])
  return text
}
