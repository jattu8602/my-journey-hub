import { useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"

const names: [RegExp, string, string][] = [
  [/^\/$/, "Home", "ホーム"],
  [/^\/blogs/, "Blog", "ブログ"],
  [/^\/blog\//, "Reading", "読書"],
  [/^\/code/, "Code", "コード"],
  [/^\/design/, "Gazette", "新聞"],
  [/^\/dragon/, "Dragon", "竜"],
]

/**
 * Page-to-page wipe. Clicks on internal links are held for a moment while two panels cover the
 * screen, the route changes underneath, and the panels lift away. Same-page hash links, new-tab
 * clicks, back/forward navigation and reduced-motion visitors all skip it.
 */
export function RouteTransition() {
  const navigate = useNavigate()
  const [phase, setPhase] = useState<"idle" | "cover" | "reveal">("idle")
  const [label, setLabel] = useState<[string, string]>(["", ""])
  const busy = useRef(false)
  // useNavigate returns a new function after every route change; reading it through a ref keeps
  // the effect below mounted, so its pending timers survive the navigation they trigger.
  const go = useRef(navigate)
  go.current = navigate

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = []
    const wipeTo = (url: URL) => {
      busy.current = true
      const match = names.find(([re]) => re.test(url.pathname))
      setLabel(match ? [match[1], match[2]] : ["", ""])
      setPhase("cover")
      timers.push(setTimeout(() => {
        go.current(url.pathname + url.search + url.hash)
        timers.push(setTimeout(() => {
          setPhase("reveal")
          timers.push(setTimeout(() => {
            setPhase("idle")
            busy.current = false
          }, 750))
        }, 380))
      }, 560))
    }
    const eligible = (url: URL) =>
      !busy.current && url.origin === window.location.origin && url.pathname !== window.location.pathname &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = e.target instanceof Element ? e.target.closest("a") : null
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return
      const url = new URL(a.href, window.location.href)
      if (!eligible(url)) return
      e.preventDefault()
      wipeTo(url)
    }
    // Code that navigates without a link (the command palette) asks for the same wipe.
    const onGo = (e: Event) => {
      const url = new URL((e as CustomEvent<string>).detail, window.location.href)
      if (eligible(url)) wipeTo(url)
      else if (!busy.current) go.current(url.pathname + url.search + url.hash)
    }
    window.addEventListener("route-go", onGo)
    document.addEventListener("click", onClick, true)
    return () => {
      document.removeEventListener("click", onClick, true)
      window.removeEventListener("route-go", onGo)
      timers.forEach(clearTimeout)
    }
  }, [])

  if (phase === "idle") return null
  return (
    <div className="route-wipe" data-phase={phase} aria-hidden="true">
      <span className="route-wipe-accent" />
      <span className="route-wipe-ink">
        <span className="route-wipe-label">
          <span className="font-jp text-sm tracking-[0.3em] text-[#ff8a1f]">{label[1]}</span>
          <span className="font-wide font-black uppercase text-[clamp(2.5rem,9vw,7rem)] leading-none text-[#f6f2ea]">{label[0]}</span>
        </span>
      </span>
    </div>
  )
}
