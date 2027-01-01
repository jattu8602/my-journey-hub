import { useEffect, useRef } from "react"

const GAP = 24
const REACH = 150

/**
 * Manga-halftone backdrop on a canvas. Dots breathe in a slow wave, swell and turn accent-coloured
 * near the pointer, and a click sends a ripple through them. Pauses when scrolled out of view and
 * draws a single still frame for visitors who prefer reduced motion.
 */
export function HalftoneField({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let w = 0
    let h = 0
    let frame = 0
    let visible = true
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999 }
    let ripples: { x: number; y: number; t: number }[] = []
    let base = "255 255 255"
    let hot = "255 138 31"

    const readColors = () => {
      const probe = document.createElement("span")
      probe.style.cssText = "position:absolute;visibility:hidden;color:hsl(var(--foreground));background:hsl(var(--accent))"
      canvas.parentElement?.appendChild(probe)
      const cs = getComputedStyle(probe)
      const rgb = (v: string) => (v.match(/\d+(\.\d+)?/g) ?? ["255", "255", "255"]).slice(0, 3).join(" ")
      base = rgb(cs.color)
      hot = rgb(cs.backgroundColor)
      probe.remove()
    }

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      w = r.width
      h = r.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (reduced) draw(0)
    }

    const draw = (now: number) => {
      ctx.clearRect(0, 0, w, h)
      pointer.x += (pointer.tx - pointer.x) * 0.14
      pointer.y += (pointer.ty - pointer.y) * 0.14
      ripples = ripples.filter((r) => now - r.t < 1600)

      const cols = Math.ceil(w / GAP) + 1
      const rows = Math.ceil(h / GAP) + 1
      const hotDots: [number, number, number, number][] = []

      ctx.fillStyle = `rgb(${base} / 0.16)`
      ctx.beginPath()
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const x = i * GAP + (j % 2 ? GAP / 2 : 0)
          const y = j * GAP
          const wave = Math.sin(x * 0.011 + y * 0.017 - now * 0.0011) * 0.5 + 0.5
          const radius = 0.9 + wave * 1.1
          const dx = x - pointer.x
          const dy = y - pointer.y
          const near = Math.exp(-(dx * dx + dy * dy) / (2 * REACH * REACH))
          let heat = near
          for (const r of ripples) {
            const age = now - r.t
            const ring = Math.hypot(x - r.x, y - r.y) - age * 0.5
            heat += Math.exp(-(ring * ring) / 1800) * (1 - age / 1600)
          }
          if (heat > 0.06) {
            hotDots.push([x, y, radius + heat * 4.6, Math.min(1, heat)])
          } else {
            ctx.moveTo(x + radius, y)
            ctx.arc(x, y, radius, 0, Math.PI * 2)
          }
        }
      }
      ctx.fill()

      for (const [x, y, radius, heat] of hotDots) {
        ctx.fillStyle = `rgb(${hot} / ${0.18 + heat * 0.7})`
        ctx.beginPath()
        ctx.arc(x, y, radius, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const loop = (now: number) => {
      if (visible) draw(now)
      frame = requestAnimationFrame(loop)
    }

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      pointer.tx = e.clientX - r.left
      pointer.ty = e.clientY - r.top
      if (pointer.x < -9000) {
        pointer.x = pointer.tx
        pointer.y = pointer.ty
      }
    }
    const onDown = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      if (e.clientY < r.top || e.clientY > r.bottom) return
      ripples.push({ x: e.clientX - r.left, y: e.clientY - r.top, t: performance.now() })
    }

    readColors()
    resize()
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(canvas)
    const themeWatch = new MutationObserver(() => {
      readColors()
      if (reduced) draw(0)
    })
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    window.addEventListener("resize", resize)
    if (!reduced) {
      window.addEventListener("pointermove", onMove, { passive: true })
      window.addEventListener("pointerdown", onDown, { passive: true })
      frame = requestAnimationFrame(loop)
    }
    return () => {
      cancelAnimationFrame(frame)
      io.disconnect()
      themeWatch.disconnect()
      window.removeEventListener("resize", resize)
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerdown", onDown)
    }
  }, [])

  return <canvas ref={ref} className={`pointer-events-none ${className}`} aria-hidden="true" />
}
