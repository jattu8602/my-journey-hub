import { useCallback, useEffect, useRef, useState } from "react"
import type { CSSProperties, PointerEvent as ReactPointerEvent } from "react"
import type { IconType } from "react-icons"
import {
  SiAndroid, SiArduino, SiC, SiClerk, SiCplusplus, SiCss, SiDart, SiDjango, SiDocker, SiEspressif, SiFigma, SiFirebase,
  SiFlutter, SiFramer, SiGit, SiGithub, SiGithubactions, SiGnubash, SiGooglechrome, SiGooglecloud, SiGooglegemini,
  SiGooglemaps, SiGreensock, SiHtml5, SiJavascript, SiLinux, SiMongodb, SiMysql, SiNextdotjs, SiNodedotjs, SiOpenjdk,
  SiPrisma, SiPython, SiRazorpay, SiReact, SiRender, SiShadcnui, SiTailwindcss, SiThreedotjs, SiTomtom, SiTypescript,
  SiUbuntu, SiVercel, SiVim, SiVite, SiWordpress,
} from "react-icons/si"
import { FaAws } from "react-icons/fa"
import { Hand, LayoutGrid, Orbit, Shuffle, Sparkles } from "lucide-react"
import { SectionHeader } from "./SectionHeader"
import { flagship, projects } from "@/data/portfolio"

type Cat = "lang" | "web" | "back" | "mobile" | "lab" | "ops" | "kit"

const cats: { id: Cat; name: string; jp: string }[] = [
  { id: "lang", name: "Languages", jp: "言語" },
  { id: "web", name: "Frontend", jp: "フロント" },
  { id: "back", name: "Backend & data", jp: "バック" },
  { id: "mobile", name: "Mobile", jp: "モバイル" },
  { id: "lab", name: "AI & hardware", jp: "ハード" },
  { id: "ops", name: "Cloud & DevOps", jp: "クラウド" },
  { id: "kit", name: "Tools & APIs", jp: "道具" },
]

// `null` colour means the brand mark is monochrome and follows the text colour.
type Skill = { name: string; Icon: IconType; color: string | null; cat: Cat }
const s = (name: string, Icon: IconType, color: string | null, cat: Cat): Skill => ({ name, Icon, color, cat })

const skills: Skill[] = [
  s("JavaScript", SiJavascript, "#E8B400", "lang"), s("TypeScript", SiTypescript, "#3178C6", "lang"),
  s("Python", SiPython, "#3776AB", "lang"), s("C", SiC, "#5C6BC0", "lang"), s("C++", SiCplusplus, "#00599C", "lang"),
  s("Java", SiOpenjdk, "#E76F00", "lang"), s("Dart", SiDart, "#0175C2", "lang"), s("HTML", SiHtml5, "#E34F26", "lang"),
  s("CSS", SiCss, "#663399", "lang"), s("Bash", SiGnubash, "#4EAA25", "lang"),

  s("React", SiReact, "#149ECA", "web"), s("Next.js", SiNextdotjs, null, "web"), s("Tailwind", SiTailwindcss, "#06B6D4", "web"),
  s("GSAP", SiGreensock, "#5FA400", "web"), s("Three.js", SiThreedotjs, null, "web"), s("Framer Motion", SiFramer, "#0055FF", "web"),
  s("shadcn/ui", SiShadcnui, null, "web"), s("Vite", SiVite, "#7C5CFF", "web"),

  s("Node.js", SiNodedotjs, "#5FA04E", "back"), s("Django", SiDjango, "#0C4B33", "back"), s("Prisma", SiPrisma, null, "back"),
  s("MongoDB", SiMongodb, "#47A248", "back"), s("MySQL", SiMysql, "#4479A1", "back"), s("Firebase", SiFirebase, "#F5820D", "back"),

  s("React Native", SiReact, "#149ECA", "mobile"), s("Flutter", SiFlutter, "#02569B", "mobile"), s("Android", SiAndroid, "#34A853", "mobile"),

  s("Gemini AI", SiGooglegemini, "#8E75B2", "lab"), s("ESP32", SiEspressif, "#E7352C", "lab"), s("Arduino", SiArduino, "#00878F", "lab"),

  s("Google Cloud", SiGooglecloud, "#4285F4", "ops"), s("AWS", FaAws, "#FF9900", "ops"), s("Docker", SiDocker, "#2496ED", "ops"),
  s("GitHub Actions", SiGithubactions, "#2088FF", "ops"), s("Vercel", SiVercel, null, "ops"), s("Render", SiRender, null, "ops"),
  s("Linux", SiLinux, "#D9A400", "ops"), s("Ubuntu", SiUbuntu, "#E95420", "ops"),

  s("Git", SiGit, "#F05032", "kit"), s("GitHub", SiGithub, null, "kit"), s("Figma", SiFigma, "#F24E1E", "kit"),
  s("Vim", SiVim, "#019733", "kit"), s("Razorpay", SiRazorpay, "#0C2451", "kit"), s("Clerk", SiClerk, "#6C47FF", "kit"),
  s("Google Maps", SiGooglemaps, "#4285F4", "kit"), s("TomTom", SiTomtom, "#DF1B12", "kit"),
  s("WordPress", SiWordpress, "#21759B", "kit"), s("Chrome extensions", SiGooglechrome, "#4285F4", "kit"),
]

/** Which listed projects name this tool in their stack. Drives the "shipped in" line and the bubble size. */
const shipped = new Map<string, string[]>()
for (const p of projects) for (const t of p.tech) shipped.set(t, [...(shipped.get(t) ?? []), p.name])
for (const t of ["Next.js", "Android"]) shipped.set(t, [flagship.name, ...(shipped.get(t) ?? [])])
const isCore = (sk: Skill) => shipped.has(sk.name)
const catName = (id: Cat) => cats.find((c) => c.id === id)!.name

type Body = { x: number; y: number; px: number; py: number; vx: number; vy: number; r: number }
type Geo = { w: number; h: number; big: number; small: number }

const GRAVITY = 0.5
const MAX_SPEED = 26

export function Loadout() {
  const [reduced] = useState(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  const [view, setView] = useState<"play" | "list">(reduced ? "list" : "play")
  const [filter, setFilter] = useState<Cat | "all">("all")
  const [picked, setPicked] = useState<number | null>(null)
  const [zeroG, setZeroG] = useState(false)
  const [geo, setGeo] = useState<Geo | null>(null)

  const arena = useRef<HTMLDivElement>(null)
  const els = useRef<(HTMLButtonElement | null)[]>([])
  const bodies = useRef<Body[]>([])
  const sim = useRef({ raf: 0, running: false, visible: false, started: false, calm: 0, zeroG: false, held: -1, offX: 0, offY: 0, mx: 0, my: 0, moved: 0, lastPick: 0 })

  const paint = useCallback(() => {
    bodies.current.forEach((b, i) => {
      const el = els.current[i]
      if (el) el.style.transform = `translate3d(${(b.x - b.r).toFixed(1)}px,${(b.y - b.r).toFixed(1)}px,0)`
    })
  }, [])

  const step = useCallback(() => {
    const st = sim.current, list = bodies.current, a = arena.current
    if (!a || !st.running) return
    const w = a.clientWidth, h = a.clientHeight
    const g = st.zeroG ? 0 : GRAVITY, damp = st.zeroG ? 0.999 : 0.986

    list.forEach((b, i) => {
      b.px = b.x; b.py = b.y
      if (i === st.held) {
        b.x += (st.mx - st.offX - b.x) * 0.38
        b.y += (st.my - st.offY - b.y) * 0.38
      } else {
        b.vy += g
        const sp = Math.hypot(b.vx, b.vy)
        if (sp > MAX_SPEED) { b.vx *= MAX_SPEED / sp; b.vy *= MAX_SPEED / sp }
        b.x += b.vx; b.y += b.vy
      }
    })

    // Position-based solve: push overlapping bubbles apart, lighter ones move more.
    for (let k = 0; k < 4; k++) {
      for (let i = 0; i < list.length; i++) {
        const p = list[i]
        for (let j = i + 1; j < list.length; j++) {
          const q = list[j]
          const dx = q.x - p.x, dy = q.y - p.y, min = p.r + q.r
          const d2 = dx * dx + dy * dy
          if (d2 >= min * min) continue
          const d = Math.sqrt(d2) || 0.01
          const wp = i === st.held ? 0 : 1 / (p.r * p.r), wq = j === st.held ? 0 : 1 / (q.r * q.r)
          const tot = wp + wq
          if (!tot) continue
          const push = (min - d) / tot, nx = dx / d, ny = dy / d
          p.x -= nx * push * wp; p.y -= ny * push * wp
          q.x += nx * push * wq; q.y += ny * push * wq
        }
      }
      for (const b of list) {
        if (b.x < b.r) b.x = b.r
        else if (b.x > w - b.r) b.x = w - b.r
        if (b.y > h - b.r) b.y = h - b.r
        else if (st.zeroG && b.y < b.r) b.y = b.r
      }
    }

    let energy = 0
    list.forEach((b, i) => {
      const inX = b.vx, inY = b.vy
      b.vx = (b.x - b.px) * damp
      b.vy = (b.y - b.py) * damp
      if (i !== st.held) {
        // A wall swallowed the speed: give some of it back as a bounce.
        const e = st.zeroG ? 0.92 : 0.42
        if ((b.x <= b.r + 0.01 && inX < -2) || (b.x >= w - b.r - 0.01 && inX > 2)) b.vx = -inX * e
        if ((b.y >= h - b.r - 0.01 && inY > 3) || (st.zeroG && b.y <= b.r + 0.01 && inY < -2)) b.vy = -inY * e
      }
      energy += Math.abs(b.vx) + Math.abs(b.vy)
    })

    paint()
    st.calm = energy < list.length * 0.06 && st.held < 0 ? st.calm + 1 : 0
    if (st.calm > 80 && !st.zeroG) { st.running = false; return }
    st.raf = requestAnimationFrame(step)
  }, [paint])

  const wake = useCallback(() => {
    const st = sim.current
    st.calm = 0
    if (st.running || !st.visible || !st.started) return
    st.running = true
    st.raf = requestAnimationFrame(step)
  }, [step])

  // Measure the arena, size the bubbles to fill about 40% of it, and drop them in from above.
  useEffect(() => {
    if (view !== "play") return
    const a = arena.current
    if (!a) return
    const st = sim.current
    const measure = () => {
      const w = a.clientWidth, h = a.clientHeight
      if (!w || !h) return
      const base = Math.max(19, Math.min(43, Math.sqrt((w * h * 0.4) / (skills.length * Math.PI))))
      const g: Geo = { w, h, big: Math.round(base * 1.16), small: Math.round(base * 0.9) }
      const fresh = bodies.current.length !== skills.length
      bodies.current = skills.map((sk, i) => {
        const r = isCore(sk) ? g.big : g.small
        const old = bodies.current[i]
        if (!fresh && old) return { ...old, r, x: Math.min(w - r, Math.max(r, old.x)), y: Math.min(h - r, old.y) }
        const x = r + Math.random() * (w - 2 * r), y = -r - 30 - i * (base * 0.95)
        return { x, y, px: x, py: y, vx: (Math.random() - 0.5) * 3, vy: 0, r }
      })
      setGeo(g)
      paint()
      wake()
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(a)
    const io = new IntersectionObserver(([en]) => {
      st.visible = en.isIntersecting
      if (en.isIntersecting && en.intersectionRatio > 0.2) st.started = true
      if (st.visible) wake()
      else { st.running = false; cancelAnimationFrame(st.raf) }
    }, { threshold: [0, 0.2, 0.5] })
    io.observe(a)
    return () => {
      ro.disconnect(); io.disconnect()
      cancelAnimationFrame(st.raf)
      st.running = false; st.started = false
      bodies.current = []
    }
  }, [view, paint, wake])

  useEffect(() => { paint() }, [geo, paint])

  const kick = useCallback((match: (i: number) => boolean, power: number) => {
    bodies.current.forEach((b, i) => {
      if (!match(i)) return
      b.vx += (Math.random() - 0.5) * power
      b.vy -= power * (0.6 + Math.random() * 0.6)
    })
    wake()
  }, [wake])

  const choose = (c: Cat | "all") => {
    setFilter(c)
    setPicked(null)
    if (view === "play") kick((i) => c === "all" || skills[i].cat === c, c === "all" ? 7 : 13)
  }

  const toggleZeroG = () => {
    const next = !zeroG
    setZeroG(next)
    sim.current.zeroG = next
    bodies.current.forEach((b) => { b.vx += (Math.random() - 0.5) * (next ? 5 : 2); b.vy += (Math.random() - 0.5) * (next ? 5 : 2) })
    wake()
  }

  const local = (e: ReactPointerEvent) => {
    const r = arena.current!.getBoundingClientRect()
    return [e.clientX - r.left, e.clientY - r.top] as const
  }

  const onBubbleDown = (i: number) => (e: ReactPointerEvent) => {
    if (e.pointerType === "touch" || e.button !== 0) return // touch keeps page scrolling; a tap still selects
    const st = sim.current, b = bodies.current[i]
    if (!b) return
    const [x, y] = local(e)
    st.held = i; st.mx = x; st.my = y; st.offX = x - b.x; st.offY = y - b.y; st.moved = 0
    arena.current!.setPointerCapture(e.pointerId)
    e.preventDefault()
    wake()
  }

  const onArenaMove = (e: ReactPointerEvent) => {
    if (e.pointerType === "touch") return
    const st = sim.current
    const [x, y] = local(e)
    const dx = x - st.mx, dy = y - st.my
    st.mx = x; st.my = y
    if (st.held >= 0) { st.moved += Math.abs(dx) + Math.abs(dy); return }
    // Sweeping the pointer through the pile nudges whatever it passes.
    const speed = Math.min(30, Math.hypot(dx, dy))
    if (speed < 3) return
    let hit = false
    for (const b of bodies.current) {
      const ox = b.x - x, oy = b.y - y, d = Math.hypot(ox, oy)
      if (d > b.r + 46 || d < 0.01) continue
      const f = (speed * 0.05 * (1 - d / (b.r + 46)))
      b.vx += (ox / d) * f * 4 + dx * 0.02; b.vy += (oy / d) * f * 4 + dy * 0.02
      hit = true
    }
    if (hit) wake()
  }

  const onArenaUp = (e: ReactPointerEvent) => {
    const st = sim.current
    if (st.held < 0) return
    const i = st.held
    st.held = -1
    if (arena.current?.hasPointerCapture(e.pointerId)) arena.current.releasePointerCapture(e.pointerId)
    if (st.moved < 6) { setPicked(i); st.lastPick = performance.now() }
    wake()
  }

  const onBubbleClick = (i: number) => () => {
    // Mouse picks are handled on pointer-up (the arena holds the capture); this is the tap and keyboard path.
    if (performance.now() - sim.current.lastPick < 400) return
    setPicked(i)
    kick((j) => j === i, 10)
  }

  const sel = picked === null ? null : skills[picked]
  const selShipped = sel ? shipped.get(sel.name) : undefined
  const count = (c: Cat | "all") => (c === "all" ? skills.length : skills.filter((x) => x.cat === c).length)
  const showLabels = !!geo && geo.small >= 29

  return (
    <section id="stack" className="scroll-mt-24 max-w-7xl mx-auto px-6 md:px-10 py-14 md:py-20">
      <SectionHeader index="06" title="Loadout" jp="装備">
        {skills.length} tools across {cats.length} groups, {count("lang")} of them languages. Grab one and throw it.
      </SectionHeader>

      <div className="reveal">
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter skills by group">
            {[{ id: "all" as const, name: "All" }, ...cats].map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => choose(c.id)}
                aria-pressed={filter === c.id}
                className="skill-tab"
              >
                {c.name}
                <span className="skill-tab-n">{count(c.id)}</span>
              </button>
            ))}
          </div>
          {!reduced && (
            <div className="ml-auto flex rounded-full border border-border bg-card p-0.5" role="group" aria-label="View">
              <button type="button" onClick={() => setView("play")} aria-pressed={view === "play"} className="skill-view"><Sparkles className="w-3.5 h-3.5" aria-hidden="true" />Playground</button>
              <button type="button" onClick={() => setView("list")} aria-pressed={view === "list"} className="skill-view"><LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />List</button>
            </div>
          )}
        </div>

        {view === "play" ? (
          <div
            ref={arena}
            className="skill-arena"
            onPointerMove={onArenaMove}
            onPointerUp={onArenaUp}
            onPointerCancel={onArenaUp}
          >
            <p className="skill-arena-ghost" aria-hidden="true">GRAB · THROW · FILTER</p>

            {skills.map((sk, i) => {
              const r = geo ? (isCore(sk) ? geo.big : geo.small) : 0
              return (
                <button
                  key={sk.name}
                  ref={(el) => { els.current[i] = el }}
                  type="button"
                  tabIndex={-1}
                  aria-hidden="true"
                  className="skill-b"
                  data-cursor="Grab"
                  data-dim={filter !== "all" && sk.cat !== filter}
                  data-on={picked === i}
                  style={{ width: r * 2, height: r * 2, visibility: geo ? "visible" : "hidden", "--c": sk.color ?? "hsl(var(--foreground))" } as CSSProperties}
                  onPointerDown={onBubbleDown(i)}
                  onClick={onBubbleClick(i)}
                >
                  <span className="skill-b-in">
                    <sk.Icon style={{ width: r * (showLabels ? 0.62 : 0.86), height: r * (showLabels ? 0.62 : 0.86), color: sk.color ?? undefined }} />
                    {showLabels && <span className="skill-b-label">{sk.name}</span>}
                  </span>
                </button>
              )
            })}

            <div className="skill-hud" aria-live="polite">
              {sel ? (
                <>
                  <span className="skill-hud-icon" style={{ "--c": sel.color ?? "hsl(var(--foreground))" } as CSSProperties}>
                    <sel.Icon className="w-5 h-5" style={{ color: sel.color ?? undefined }} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display font-bold text-sm leading-tight truncate">{sel.name}</span>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground mt-0.5">{catName(sel.cat)}</span>
                    {selShipped && <span className="block text-xs text-foreground/80 mt-1.5">Shipped in {selShipped.join(", ")}</span>}
                  </span>
                </>
              ) : (
                <>
                  <span className="skill-hud-icon"><Hand className="w-5 h-5 text-accent" aria-hidden="true" /></span>
                  <span>
                    <span className="block font-display font-bold text-sm leading-tight">Pick one up</span>
                    <span className="block text-xs text-muted-foreground mt-1">Drag and throw, or click for details. Bigger means it shipped in a project above.</span>
                  </span>
                </>
              )}
            </div>

            <div className="absolute right-3 top-3 flex gap-1.5">
              <button type="button" onClick={() => kick(() => true, 16)} className="skill-ctl" data-cursor="Shake"><Shuffle className="w-3.5 h-3.5" aria-hidden="true" />Shake</button>
              <button type="button" onClick={toggleZeroG} aria-pressed={zeroG} className="skill-ctl" data-cursor={zeroG ? "Land" : "Float"}><Orbit className="w-3.5 h-3.5" aria-hidden="true" />Zero-G</button>
            </div>
          </div>
        ) : null}

        {/* The full list: the visible view when chosen, and the accessible one behind the playground. */}
        <div className={view === "list" ? "rounded-3xl border border-border bg-card divide-y divide-border" : "sr-only"}>
          {cats.filter((c) => filter === "all" || c.id === filter).map((c) => (
            <div key={c.id} className="grid md:grid-cols-[13rem_1fr] gap-3 md:gap-6 px-5 md:px-8 py-5 md:py-6">
              <div>
                <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-accent">{c.name}</h3>
                <p className="font-jp text-xs text-muted-foreground mt-1" aria-hidden="true">{c.jp}</p>
              </div>
              <ul className="flex flex-wrap gap-2">
                {skills.filter((x) => x.cat === c.id).map((x) => (
                  <li key={x.name} className="skill-chip" style={{ "--c": x.color ?? "hsl(var(--foreground))" } as CSSProperties}>
                    <x.Icon className="w-4 h-4" style={{ color: x.color ?? undefined }} aria-hidden="true" />
                    {x.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
