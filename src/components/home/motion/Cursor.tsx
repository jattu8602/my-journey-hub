import { useEffect, useRef } from "react"

/**
 * Follower ring for mouse users. It trails the pointer, grows over links and buttons, and turns
 * into a labelled badge over anything with `data-cursor="Label"`. Elements with `data-magnetic`
 * lean toward the pointer. Never mounts its behaviour on touch devices or with reduced motion.
 */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ring.current
    const text = label.current
    if (!el || !text) return
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (!fine || reduced) return

    let x = 0, y = 0, tx = 0, ty = 0, frame = 0, seen = false
    let magnet: HTMLElement | null = null

    const release = () => {
      if (magnet) magnet.style.transform = ""
      magnet = null
    }

    const onMove = (e: PointerEvent) => {
      tx = e.clientX
      ty = e.clientY
      if (!seen) {
        seen = true
        x = tx
        y = ty
        el.dataset.on = "1"
      }
      const target = e.target instanceof Element ? e.target : null
      const tagged = target?.closest<HTMLElement>("[data-cursor]")
      const interactive = target?.closest("a, button, [role='button'], summary")
      if (tagged) {
        el.dataset.state = "label"
        if (text.textContent !== tagged.dataset.cursor) text.textContent = tagged.dataset.cursor ?? ""
      } else {
        el.dataset.state = interactive ? "link" : "idle"
      }

      const m = target?.closest<HTMLElement>("[data-magnetic]") ?? null
      if (m !== magnet) release()
      if (m) {
        magnet = m
        const r = m.getBoundingClientRect()
        m.style.transform = `translate(${(e.clientX - (r.left + r.width / 2)) * 0.22}px, ${(e.clientY - (r.top + r.height / 2)) * 0.32}px)`
      }
    }
    const onLeave = () => {
      delete el.dataset.on
      seen = false
      release()
    }
    const onDown = () => (el.dataset.down = "1")
    const onUp = () => delete el.dataset.down

    const loop = () => {
      x += (tx - x) * 0.2
      y += (ty - y) * 0.2
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`
      frame = requestAnimationFrame(loop)
    }
    frame = requestAnimationFrame(loop)

    window.addEventListener("pointermove", onMove, { passive: true })
    window.addEventListener("pointerdown", onDown, { passive: true })
    window.addEventListener("pointerup", onUp, { passive: true })
    document.documentElement.addEventListener("pointerleave", onLeave)
    return () => {
      cancelAnimationFrame(frame)
      release()
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerdown", onDown)
      window.removeEventListener("pointerup", onUp)
      document.documentElement.removeEventListener("pointerleave", onLeave)
    }
  }, [])

  return (
    <div ref={ring} className="cursor-ring" data-state="idle" aria-hidden="true">
      <span className="cursor-ring-body"><span ref={label} className="cursor-ring-label" /></span>
    </div>
  )
}
