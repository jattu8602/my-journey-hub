import { useEffect, useRef } from "react"
import { marquee } from "@/data/portfolio"
import { Sparkle } from "@/components/ol/bits"

function Row({ trackRef }: { trackRef: React.RefObject<HTMLDivElement> }) {
  // Content is doubled so the strip can wrap at its halfway point without a visible seam.
  const items = [...marquee, ...marquee]
  return (
    <div className="flex overflow-hidden" aria-hidden="true">
      <div ref={trackRef} className="flex shrink-0 items-center will-change-transform">
        {items.map((item, i) => (
          <span key={i} className="flex items-center px-5 font-display text-xl font-extrabold sm:text-2xl md:text-[1.7rem]">
            {item}
            <Sparkle className="ml-10 w-4 opacity-70" />
          </span>
        ))}
      </div>
    </div>
  )
}

/**
 * Two counter-running strips whose speed, direction and lean follow the page's scroll velocity:
 * they drift on their own, surge when the visitor scrolls, and reverse when the scroll reverses.
 */
export function Marquee() {
  const wrap = useRef<HTMLDivElement>(null)
  const a = useRef<HTMLDivElement>(null)
  const b = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = wrap.current
    if (!el || !a.current || !b.current) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const tracks = [a.current, b.current]
    const offset = [0, 0]
    let frame = 0
    let visible = true
    let lastY = window.scrollY
    let lastT = performance.now()
    let velocity = 0
    let direction = 1

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: "200px" })
    io.observe(el)

    const loop = (now: number) => {
      const dt = Math.min(64, now - lastT)
      lastT = now
      const y = window.scrollY
      const raw = ((y - lastY) / Math.max(1, dt)) * 16
      lastY = y
      velocity += (raw - velocity) * 0.12
      if (Math.abs(velocity) > 0.6) direction = velocity > 0 ? 1 : -1
      if (visible) {
        const step = (0.9 + Math.min(26, Math.abs(velocity)) * 0.55) * (dt / 16) * direction
        const skew = Math.max(-9, Math.min(9, velocity * 0.35))
        tracks.forEach((track, i) => {
          const half = track.scrollWidth / 2
          offset[i] += i === 0 ? -step : step
          if (offset[i] <= -half) offset[i] += half
          if (offset[i] > 0) offset[i] -= half
          track.style.transform = `translate3d(${offset[i]}px, 0, 0) skewX(${i === 0 ? -skew : skew}deg)`
        })
      }
      frame = requestAnimationFrame(loop)
    }
    frame = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(frame)
      io.disconnect()
    }
  }, [])

  return (
    <div ref={wrap} className="relative py-6 -my-2 overflow-hidden">
      <div className="-rotate-1 scale-[1.03] bg-slab py-3.5 text-sun">
        <Row trackRef={a} />
      </div>
      <div className="-mt-1 rotate-1 scale-[1.03] bg-lav py-3.5 text-ink">
        <Row trackRef={b} />
      </div>
    </div>
  )
}
