import { useEffect, useRef } from "react"

type Part = string | { text: string; accent?: boolean }

/**
 * A statement that "inks in" word by word as it scrolls through the viewport.
 * Words start dim and reach full strength in reading order, tied directly to scroll position.
 */
export function ScrubText({ parts, className = "" }: { parts: Part[]; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const words = parts.flatMap((p) => {
    const text = typeof p === "string" ? p : p.text
    const accent = typeof p !== "string" && !!p.accent
    return text.split(" ").filter(Boolean).map((w) => ({ w, accent }))
  })

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const spans = Array.from(el.querySelectorAll<HTMLElement>("[data-w]"))
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      spans.forEach((s) => (s.style.opacity = "1"))
      return
    }
    let frame = 0
    const update = () => {
      frame = 0
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      // 0 when the block's top reaches 85% of the viewport, 1 when its bottom reaches 45%.
      const progress = Math.max(0, Math.min(1, (vh * 0.85 - r.top) / (r.height + vh * 0.4)))
      const head = progress * (spans.length + 3)
      spans.forEach((s, i) => {
        s.style.opacity = String(0.14 + 0.86 * Math.max(0, Math.min(1, head - i)))
      })
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <p ref={ref} className={className}>
      {words.map(({ w, accent }, i) => (
        <span key={i} data-w className={`inline-block mr-[0.28em] transition-opacity duration-200 ${accent ? "text-accent" : ""}`} style={{ opacity: 0.14 }}>
          {w}
        </span>
      ))}
    </p>
  )
}
