import { useEffect, useRef, useState, type PointerEvent } from "react"
import type { Accent } from "@/data/portfolio"

export const accentText: Record<Accent, string> = {
  orange: "text-accent", cyan: "text-cyan", hot: "text-hot", violet: "text-violet", amber: "text-amber",
}
export const accentBg: Record<Accent, string> = {
  orange: "bg-accent", cyan: "bg-cyan", hot: "bg-hot", violet: "bg-violet", amber: "bg-amber",
}
export const accentBorder: Record<Accent, string> = {
  orange: "border-accent", cyan: "border-cyan", hot: "border-hot", violet: "border-violet", amber: "border-amber",
}
export const accentVar: Record<Accent, string> = {
  orange: "var(--accent)", cyan: "var(--cyan)", hot: "var(--hot)", violet: "var(--violet)", amber: "var(--amber)",
}

/** Feeds the pointer position to the `.spot` card highlight. */
export function trackSpot(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`)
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
