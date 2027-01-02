import { useEffect, useId, useRef } from "react"

/**
 * Jugnu (Hindi for "firefly"), the site's companion: a firefly with headphones whose lantern
 * glows while something is shipping. The same drawing appears in the GitHub profile art.
 */
const P = {
  body: "#7b4fc4", bodyDark: "#5a2f8f", out: "#2e1a52", face: "#f7f1ff", belly: "#e4dcf7",
  wing: "#bfe3d0", wingLine: "#7fc3a1", glow: "#ffc53d", glowLight: "#fff1ba", glowDark: "#e39d12",
  phones: "#f47b2f", phonesDark: "#c2530d", cheek: "#ff9db0", mouth: "#3a1d4f", tongue: "#ff7f9e", eye: "#1b1626",
}

export type JugnuMood = "happy" | "sleep" | "wow"

interface Props {
  mood?: JugnuMood
  /** Raise and wave the right arm (ignored while asleep). */
  wave?: boolean
  /** Eyes follow the pointer. */
  track?: boolean
  /** Hover in place. Turn off where a parent already moves him. */
  float?: boolean
  shadow?: boolean
  className?: string
  title?: string
}

export function Jugnu({ mood = "happy", wave = false, track = false, float = true, shadow = true, className = "", title }: Props) {
  const id = useId().replace(/:/g, "")
  const ref = useRef<SVGSVGElement>(null)
  const asleep = mood === "sleep"
  const waving = wave && !asleep
  const stroke = { stroke: P.out, strokeWidth: 3, strokeLinejoin: "round" as const }

  useEffect(() => {
    const el = ref.current
    if (!track || asleep || !el) return
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return
    let frame = 0
    let px = 0
    let py = 0
    const apply = () => {
      frame = 0
      const r = el.getBoundingClientRect()
      const dx = px - (r.left + r.width / 2)
      const dy = py - (r.top + r.height * 0.38)
      const d = Math.hypot(dx, dy) || 1
      const reach = Math.min(1, d / 240) * 4
      el.style.setProperty("--jx", `${((dx / d) * reach).toFixed(2)}px`)
      el.style.setProperty("--jy", `${((dy / d) * reach).toFixed(2)}px`)
    }
    const onMove = (e: PointerEvent) => {
      px = e.clientX
      py = e.clientY
      if (!frame) frame = requestAnimationFrame(apply)
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    return () => {
      window.removeEventListener("pointermove", onMove)
      cancelAnimationFrame(frame)
    }
  }, [track, asleep])

  return (
    <svg ref={ref} viewBox="0 0 240 256" className={className} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <defs>
        <radialGradient id={`${id}-halo`}>
          <stop offset="0" stopColor={P.glow} stopOpacity=".75" />
          <stop offset=".55" stopColor={P.glow} stopOpacity=".22" />
          <stop offset="1" stopColor={P.glow} stopOpacity="0" />
        </radialGradient>
        <clipPath id={`${id}-sh`}><circle cx="160" cy="150" r="15" /></clipPath>
      </defs>

      {shadow && <ellipse className="j-shadow" cx="120" cy="249" rx="52" ry="6.5" fill="#1b1626" opacity=".16" />}

      <g className={asleep ? "j-sleep" : float ? "j-float" : undefined}>
        <g className="j-wl">
          <ellipse cx="60" cy="132" rx="29" ry="50" transform="rotate(-30 60 132)" fill={P.wing} stroke={P.wingLine} strokeWidth="2.5" opacity=".92" />
          <path d="M78,150 Q58,128 46,98" fill="none" stroke={P.wingLine} strokeWidth="2" strokeLinecap="round" opacity=".8" />
        </g>
        <g className="j-wr">
          <ellipse cx="180" cy="132" rx="29" ry="50" transform="rotate(30 180 132)" fill={P.wing} stroke={P.wingLine} strokeWidth="2.5" opacity=".92" />
          <path d="M162,150 Q182,128 194,98" fill="none" stroke={P.wingLine} strokeWidth="2" strokeLinecap="round" opacity=".8" />
        </g>

        {/* lantern */}
        <circle className="j-halo" cx="120" cy="208" r="70" fill={`url(#${id}-halo)`} />
        <ellipse cx="120" cy="206" rx="42" ry="36" fill={P.glow} stroke={P.glowDark} strokeWidth="3" />
        <ellipse className="j-core" cx="120" cy="212" rx="30" ry="24" fill={P.glowLight} />
        <path d="M82,204 Q120,220 158,204 M92,224 Q120,236 148,224" fill="none" stroke={P.glowDark} strokeWidth="2.4" strokeLinecap="round" opacity=".75" />

        {/* body */}
        <ellipse cx="120" cy="166" rx="46" ry="42" fill={P.body} {...stroke} />
        <ellipse cx="120" cy="175" rx="29" ry="26" fill={P.belly} />
        <ellipse cx="90" cy="206" rx="13" ry="8" fill={P.bodyDark} {...stroke} />
        <ellipse cx="150" cy="206" rx="13" ry="8" fill={P.bodyDark} {...stroke} />
        <ellipse cx="78" cy="168" rx="9.5" ry="17" transform="rotate(18 78 168)" fill={P.body} {...stroke} />
        {!waving && <ellipse cx="162" cy="168" rx="9.5" ry="17" transform="rotate(-18 162 168)" fill={P.body} {...stroke} />}

        {/* head and headphones */}
        <ellipse cx="120" cy="90" rx="62" ry="54" fill={P.body} {...stroke} />
        <path d="M60,96 C56,18 184,18 180,96" fill="none" stroke={P.phonesDark} strokeWidth="11" strokeLinecap="round" />
        <path d="M60,96 C56,18 184,18 180,96" fill="none" stroke={P.phones} strokeWidth="6.5" strokeLinecap="round" />
        <g className="j-al">
          <path d="M102,40 Q94,16 76,13" fill="none" stroke={P.out} strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="74" cy="13" r="7.5" fill={P.glow} stroke={P.glowDark} strokeWidth="2.5" />
        </g>
        <g className="j-ar">
          <path d="M138,40 Q146,16 164,13" fill="none" stroke={P.out} strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="166" cy="13" r="7.5" fill={P.glow} stroke={P.glowDark} strokeWidth="2.5" />
        </g>
        <rect x="45" y="76" width="21" height="38" rx="10.5" fill={P.phones} stroke={P.phonesDark} strokeWidth="2.8" />
        <rect x="174" y="76" width="21" height="38" rx="10.5" fill={P.phones} stroke={P.phonesDark} strokeWidth="2.8" />

        {/* face */}
        <ellipse cx="120" cy="99" rx="46" ry="36" fill={P.face} />
        {asleep ? (
          <path d="M89,93 q12,9 24,0 M127,93 q12,9 24,0" fill="none" stroke={P.eye} strokeWidth="3.6" strokeLinecap="round" />
        ) : (
          <g className="j-look">
            <g className="j-blink">
              <circle cx="101" cy="92" r={mood === "wow" ? 13 : 11.5} fill={P.eye} />
              <circle cx="139" cy="92" r={mood === "wow" ? 13 : 11.5} fill={P.eye} />
              <circle cx="97.5" cy="88" r="4.2" fill="#fff" />
              <circle cx="135.5" cy="88" r="4.2" fill="#fff" />
              <circle cx="105" cy="96.5" r="1.9" fill="#fff" />
              <circle cx="143" cy="96.5" r="1.9" fill="#fff" />
            </g>
          </g>
        )}
        <ellipse cx="84" cy="108" rx="8.5" ry="5.2" fill={P.cheek} opacity=".85" />
        <ellipse cx="156" cy="108" rx="8.5" ry="5.2" fill={P.cheek} opacity=".85" />
        {asleep ? (
          <ellipse cx="120" cy="113" rx="4" ry="5" fill={P.mouth} />
        ) : mood === "wow" ? (
          <ellipse cx="120" cy="115" rx="6.5" ry="8" fill={P.mouth} />
        ) : (
          <>
            <path d="M108,107 Q120,126 132,107 Z" fill={P.mouth} stroke={P.mouth} strokeWidth="2" strokeLinejoin="round" />
            <path d="M114,114 Q120,121 126,114 Q120,111 114,114Z" fill={P.tongue} />
          </>
        )}

        {/* The waving arm pivots at the shoulder. It is drawn over the head so the hand stays
            visible, and a body-coloured patch covers its base so it grows out of the body. */}
        {waving && (
          <>
            <g transform="translate(159 150)">
              <g className="j-wave"><ellipse cx="0" cy="-21" rx="10" ry="26" fill={P.body} {...stroke} /></g>
            </g>
            <ellipse cx="120" cy="166" rx="44.6" ry="40.6" fill={P.body} clipPath={`url(#${id}-sh)`} />
          </>
        )}
      </g>
    </svg>
  )
}
