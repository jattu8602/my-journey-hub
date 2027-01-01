import { useEffect, useRef } from "react"

// The site's original character, hand-drawn as SVG so each part can move on its own:
// the eyes follow the pointer, the head leans towards it, and the rest idles (breathing, blinking, hair sway).

const SKIN = "#ffd9bf"
const SKIN_SH = "#eeb092"
const SKIN_DK = "#d98f72"
const HAIR = "#15152a"
const HAIR_MID = "#25254a"
const HAIR_HI = "#4a4a8c"
const HOOD = "#1b1b2b"
const HOOD_HI = "#2a2a44"
const HOOD_DK = "#11111c"

const FACE = "M106,165 C106,215 120,248 150,270 C165,281 172,286 180,286 C188,286 195,281 210,270 C240,248 254,215 254,165 C254,110 225,88 180,88 C135,88 106,110 106,165Z"

// Back hair: alternating valleys and tips joined with curves so the clumps read as swept blades.
const BACK_HAIR = (() => {
  const pts = [[98, 226], [68, 218], [86, 188], [50, 170], [80, 150], [52, 110], [88, 112], [76, 62], [112, 84], [120, 32], [148, 62],
    [174, 12], [196, 54], [234, 22], [238, 70], [282, 50], [268, 100], [306, 102], [280, 142], [310, 168], [280, 186], [294, 218], [264, 226]]
  let d = `M${pts[0][0]},${pts[0][1]}`
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1]
    const [x1, y1] = pts[i]
    const mx = (x0 + x1) / 2
    const my = (y0 + y1) / 2
    const nx = -(y1 - y0)
    const ny = x1 - x0
    const k = i % 2 === 1 ? -0.22 : 0.16
    d += ` Q${(mx + nx * k).toFixed(1)},${(my + ny * k).toFixed(1)} ${x1},${y1}`
  }
  return `${d} L262,165 C258,120 225,95 180,95 C135,95 102,120 98,165Z`
})()

function Eye({ side }: { side: "L" | "R" }) {
  const left = side === "L"
  const cx = left ? 150 : 210
  const white = left
    ? "M129,210 C131,194 163,192 168,207 C168,224 135,226 129,210Z"
    : "M231,210 C229,194 197,192 192,207 C192,224 225,226 231,210Z"
  const lash = left
    ? "M124,207 C128,188 164,184 172,203 L168,207 C161,194 136,195 129,211 Z"
    : "M236,207 C232,188 196,184 188,203 L192,207 C199,194 224,195 231,211 Z"
  const lower = left ? "M134,222 Q149,227 164,219" : "M226,222 Q211,227 196,219"
  return (
    <g className="ch-eye">
      <path d={white} fill="#fff" />
      <g clipPath={`url(#ch-eye-${side})`}>
        <rect x={cx - 24} y={190} width={48} height={10} fill="#c9c3d6" opacity={0.55} />
        <g className="ch-iris">
          <ellipse cx={cx} cy={209} rx={11.5} ry={14} fill="url(#ch-iris)" />
          <ellipse cx={cx} cy={209} rx={11.5} ry={14} fill="none" stroke="#5a1f06" strokeWidth={2} />
          <ellipse cx={cx} cy={208} rx={5} ry={7.5} fill="#230b05" />
          <ellipse cx={cx} cy={218} rx={6} ry={3} fill="#fff3c4" opacity={0.55} />
          <circle cx={cx - 4.5} cy={202} r={4} fill="#fff" />
          <circle cx={cx + 5} cy={215} r={1.8} fill="#fff" />
        </g>
      </g>
      <path d={lash} fill={HAIR} />
      <path d={lower} fill="none" stroke={SKIN_DK} strokeWidth={1.6} strokeLinecap="round" />
    </g>
  )
}

export function Character({ className }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let frame = 0
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        // Face centre sits at roughly 50% / 48% of the drawing.
        const dx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width * 0.5)) / (window.innerWidth * 0.45)))
        const dy = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height * 0.48)) / (window.innerHeight * 0.45)))
        el.style.setProperty("--ex", `${(dx * 4.5).toFixed(2)}px`)
        el.style.setProperty("--ey", `${(dy * 3.5).toFixed(2)}px`)
        el.style.setProperty("--hx", `${(dx * 3).toFixed(2)}px`)
        el.style.setProperty("--hy", `${(dy * 2).toFixed(2)}px`)
        el.style.setProperty("--hr", `${(dx * 2.2).toFixed(2)}deg`)
      })
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    return () => {
      window.removeEventListener("pointermove", onMove)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <svg ref={ref} viewBox="0 0 360 430" className={className} role="img" aria-label="Illustration of Nitesh as an anime-style developer wearing headphones and a hoodie">
      <defs>
        <linearGradient id="ch-iris" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b3420a" />
          <stop offset=".5" stopColor="#ff8a1f" />
          <stop offset="1" stopColor="#ffe08a" />
        </linearGradient>
        <linearGradient id="ch-hood" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={HOOD_HI} />
          <stop offset="1" stopColor={HOOD} />
        </linearGradient>
        <clipPath id="ch-eye-L"><path d="M129,210 C131,194 163,192 168,207 C168,224 135,226 129,210Z" /></clipPath>
        <clipPath id="ch-eye-R"><path d="M231,210 C229,194 197,192 192,207 C192,224 225,226 231,210Z" /></clipPath>
        <clipPath id="ch-face"><path d={FACE} /></clipPath>
      </defs>

      <g className="ch-breathe">
        <g transform="translate(0,-14)">
          {/* hoodie + shoulders */}
          <path d="M22,460 L22,420 C30,356 84,326 146,312 L180,338 L214,312 C276,326 330,356 338,420 L338,460Z" fill="url(#ch-hood)" />
          <path d="M214,312 C276,326 330,356 338,420 L338,460 L300,460 C296,372 262,340 214,326Z" fill={HOOD_DK} opacity={0.55} />
          <path d="M338,420 C330,356 276,326 214,312" fill="none" stroke="#ff8a1f" strokeWidth={2.5} strokeLinecap="round" opacity={0.9} />
          {/* hood folded behind the neck */}
          <path d="M112,322 C116,282 244,282 248,322 C236,350 124,350 112,322Z" fill={HOOD_DK} />
          {/* neck */}
          <path d="M158,262 L158,312 Q180,332 202,312 L202,262Z" fill={SKIN_SH} />
          <path d="M158,276 Q180,296 202,276 L202,262 L158,262Z" fill={SKIN_DK} opacity={0.55} />
          {/* collar */}
          <path d="M146,312 L180,338 L214,312 L224,318 L180,356 L136,318Z" fill={HOOD_HI} />
          <path d="M136,318 L180,356 L224,318" fill="none" stroke={HOOD_DK} strokeWidth={2} />
          {/* drawstrings */}
          <path d="M166,346 C164,366 162,380 164,398" fill="none" stroke="#ff8a1f" strokeWidth={3} strokeLinecap="round" />
          <path d="M194,346 C197,366 198,378 196,392" fill="none" stroke="#ff8a1f" strokeWidth={3} strokeLinecap="round" />
          <rect x={161} y={396} width={6} height={11} rx={2} fill="#ffc247" />
          <rect x={193} y={390} width={6} height={11} rx={2} fill="#ffc247" />
        </g>

        <g className="ch-look">
          <g className="ch-head">
            <path d={BACK_HAIR} fill={HAIR} stroke={HAIR} strokeWidth={5} strokeLinejoin="round" />
            <path className="ch-strand" d="M172,34 C166,14 176,2 190,0 C182,10 182,22 186,34Z" fill={HAIR} />
            <path className="ch-strand ch-strand-b" d="M196,40 C198,22 210,12 224,14 C212,20 208,30 208,42Z" fill={HAIR} />

            <path d={FACE} fill={SKIN} />
            <g clipPath="url(#ch-face)">
              <path d="M100,80 H260 V176 L246,188 L234,160 L222,196 L206,158 L192,202 L174,160 L160,194 L146,158 L134,188 L120,162 L108,184 L100,176Z" fill={SKIN_SH} />
              <path d="M236,150 C250,200 236,250 196,284 L260,290 L262,150Z" fill={SKIN_SH} opacity={0.7} />
              <ellipse cx={131} cy={236} rx={13} ry={6.5} fill="#ff7d7d" opacity={0.32} />
              <ellipse cx={229} cy={236} rx={13} ry={6.5} fill="#ff7d7d" opacity={0.32} />
            </g>

            <Eye side="L" />
            <Eye side="R" />
            <path d="M126,187 Q146,175 168,184" fill="none" stroke={HAIR} strokeWidth={3.6} strokeLinecap="round" />
            <path d="M234,185 Q214,174 192,184" fill="none" stroke={HAIR} strokeWidth={3.6} strokeLinecap="round" />
            <path d="M181,232 L177,243 L183,244" fill="none" stroke={SKIN_DK} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
            <path d="M165,258 Q181,268 198,255" fill="none" stroke="#8a3a2a" strokeWidth={2.6} strokeLinecap="round" />
            <path d="M198,255 L201,252" fill="none" stroke="#8a3a2a" strokeWidth={2.6} strokeLinecap="round" />

            {/* fringe */}
            <g className="ch-bang">
              <path
                d="M100,172 C98,118 130,80 180,80 C232,80 262,118 260,172 L252,150 L245,184 L233,150 L221,192 L206,148 L192,198 L175,150 L160,190 L147,148 L134,184 L121,152 L109,180Z"
                fill={HAIR} stroke={HAIR} strokeWidth={5} strokeLinejoin="round"
              />
              <path d="M118,150 C122,116 146,94 176,90 C150,102 134,122 130,150Z" fill={HAIR_MID} />
              <path d="M200,92 C226,98 244,118 248,146 C238,124 222,108 200,92Z" fill={HAIR_HI} opacity={0.8} />
              <path d="M150,112 C162,102 176,98 190,98" fill="none" stroke={HAIR_HI} strokeWidth={3} strokeLinecap="round" opacity={0.7} />
            </g>

            {/* headphones */}
            <path d="M90,196 C70,44 290,44 270,196" fill="none" stroke="#0c0c16" strokeWidth={15} strokeLinecap="round" />
            <path d="M92,180 C80,56 280,56 268,180" fill="none" stroke="#3a3a58" strokeWidth={3} strokeLinecap="round" opacity={0.8} />
            <rect x={74} y={172} width={34} height={70} rx={15} fill="#0c0c16" />
            <rect x={252} y={172} width={34} height={70} rx={15} fill="#0c0c16" />
            <rect className="ch-glow" x={80} y={182} width={13} height={50} rx={6.5} fill="#3fe8dc" />
            <rect className="ch-glow" x={267} y={182} width={13} height={50} rx={6.5} fill="#3fe8dc" />
          </g>
        </g>
      </g>
    </svg>
  )
}
