/**
 * One scroll loop for the page's scrubbed effects, so nothing else needs its own listener:
 *
 *   data-parallax="0.15"  moves an element vertically against the scroll, relative to its parent
 *   data-drift="-0.3"     slides an element sideways as its parent crosses the viewport
 *   data-progress         receives --p (0 to 1) for how far the element has travelled through
 *                         the viewport; CSS does the rest
 *   data-pin-x            a tall section whose [data-pin-track] child scrolls sideways while the
 *                         section is pinned (desktop only; stacks normally elsewhere)
 */
export function initScrollFx() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {}
  const wide = window.matchMedia("(min-width: 1024px)")
  let frame = 0

  const measurePins = () => {
    document.querySelectorAll<HTMLElement>("[data-pin-x]").forEach((section) => {
      const track = section.querySelector<HTMLElement>("[data-pin-track]")
      if (!track) return
      if (!wide.matches) {
        section.style.height = ""
        track.style.transform = ""
        return
      }
      const extra = Math.max(0, track.scrollWidth - section.clientWidth)
      section.dataset.extra = String(extra)
      section.style.height = `${window.innerHeight + extra}px`
    })
  }

  const update = () => {
    frame = 0
    const vh = window.innerHeight

    document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
      const host = el.parentElement
      if (!host) return
      const r = host.getBoundingClientRect()
      if (r.bottom < -200 || r.top > vh + 200) return
      el.style.transform = `translate3d(0, ${((r.top + r.height / 2 - vh / 2) * Number(el.dataset.parallax)).toFixed(1)}px, 0)`
    })

    document.querySelectorAll<HTMLElement>("[data-drift]").forEach((el) => {
      const host = el.parentElement
      if (!host) return
      const r = host.getBoundingClientRect()
      if (r.bottom < -200 || r.top > vh + 200) return
      el.style.transform = `translate3d(${((r.top + r.height / 2 - vh / 2) * Number(el.dataset.drift)).toFixed(1)}px, 0, 0)`
    })

    document.querySelectorAll<HTMLElement>("[data-progress]").forEach((el) => {
      const r = el.getBoundingClientRect()
      if (r.bottom < -200 || r.top > vh + 200) return
      // "exit" tracks the element leaving through the top; the default tracks the full crossing.
      const p = el.dataset.progress === "exit" ? -r.top / Math.max(1, r.height) : (vh - r.top) / (vh + r.height)
      el.style.setProperty("--p", Math.max(0, Math.min(1, p)).toFixed(4))
    })

    if (wide.matches) {
      document.querySelectorAll<HTMLElement>("[data-pin-x]").forEach((section) => {
        const track = section.querySelector<HTMLElement>("[data-pin-track]")
        const extra = Number(section.dataset.extra ?? 0)
        if (!track || !extra) return
        const p = Math.max(0, Math.min(1, -section.getBoundingClientRect().top / extra))
        track.style.transform = `translate3d(${(-p * extra).toFixed(1)}px, 0, 0)`
        section.style.setProperty("--p", p.toFixed(4))
      })
    }
  }

  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(update)
  }
  const onResize = () => {
    measurePins()
    onScroll()
  }

  measurePins()
  update()
  // Fonts and images change the track width after first paint.
  const settle = setTimeout(onResize, 1200)
  window.addEventListener("scroll", onScroll, { passive: true })
  window.addEventListener("resize", onResize)
  return () => {
    clearTimeout(settle)
    cancelAnimationFrame(frame)
    window.removeEventListener("scroll", onScroll)
    window.removeEventListener("resize", onResize)
  }
}
