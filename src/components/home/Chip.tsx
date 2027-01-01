// "Chip", a tiny microcontroller spirit and the site's mascot (a nod to the ESP32 work).

const PIN = "#c9c9d6"

export function Chip({ mood = "happy", className }: { mood?: "happy" | "sleep"; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      {[22, 40, 58, 76].map((p) => (
        <g key={p}>
          <rect x={p - 3} y={6} width={6} height={12} rx={2} fill={PIN} />
          <rect x={p - 3} y={82} width={6} height={12} rx={2} fill={PIN} />
        </g>
      ))}
      {[36, 62].map((p) => (
        <g key={p}>
          <rect x={4} y={p - 3} width={12} height={6} rx={2} fill={PIN} />
          <rect x={84} y={p - 3} width={12} height={6} rx={2} fill={PIN} />
        </g>
      ))}
      <rect x={13} y={15} width={74} height={70} rx={13} fill="#13131f" stroke="#ff8a1f" strokeWidth={3} />
      <rect x={21} y={23} width={58} height={54} rx={8} fill="#0a0a12" />
      <ellipse cx={29} cy={60} rx={5} ry={3} fill="#ff3d6e" opacity={0.55} />
      <ellipse cx={73} cy={60} rx={5} ry={3} fill="#ff3d6e" opacity={0.55} />
      {mood === "sleep" ? (
        <>
          <path d="M32,50 q7,6 14,0" fill="none" stroke="#3fe8dc" strokeWidth={3.5} strokeLinecap="round" />
          <path d="M56,50 q7,6 14,0" fill="none" stroke="#3fe8dc" strokeWidth={3.5} strokeLinecap="round" />
          <ellipse cx={51} cy={63} rx={3} ry={2.4} fill="#3fe8dc" />
        </>
      ) : (
        <>
          <g className="chip-eye">
            <ellipse cx={38} cy={48} rx={5} ry={7} fill="#3fe8dc" />
            <ellipse cx={64} cy={48} rx={5} ry={7} fill="#3fe8dc" />
          </g>
          <circle cx={36.5} cy={45} r={1.6} fill="#fff" />
          <circle cx={62.5} cy={45} r={1.6} fill="#fff" />
          <path d="M44,60 q7,7 14,0" fill="none" stroke="#3fe8dc" strokeWidth={3} strokeLinecap="round" />
        </>
      )}
      <circle className="chip-led" cx={74} cy={29} r={2.6} fill="#ff8a1f" />
    </svg>
  )
}
