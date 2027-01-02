import { useEffect } from "react"

/** Reveal-on-scroll for every `.reveal` element on the page: adds `.is-in` once it is in view. */
export function useReveal(deps: unknown[] = []) {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in")
          io.unobserve(e.target)
        }
      }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    )
    document.querySelectorAll(".reveal:not(.is-in)").forEach((el) => io.observe(el))
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
