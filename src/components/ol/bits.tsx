import type { CSSProperties, ReactNode } from "react"

/** Soft blob that sits in a corner of a tile. Coloured with the current text colour. */
export function Wave({ className = "", corner = "tr" }: { className?: string; corner?: "tr" | "br" | "bl" | "tl" }) {
  const flip: Record<string, string> = { tr: "", br: "scale(1,-1)", bl: "scale(-1,-1)", tl: "scale(-1,1)" }
  return (
    <svg viewBox="0 0 200 200" className={`wave ${className}`} aria-hidden="true" style={{ transform: flip[corner] }}>
      <path d="M34,0 C46,34 92,22 110,58 C128,94 176,84 200,124 L200,0 Z" fill="currentColor" />
    </svg>
  )
}

/** Layered waves along the bottom edge of a wide card. */
export function Waves({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 160" preserveAspectRatio="none" className={`wave ${className}`} aria-hidden="true">
      <path d="M0,70 C160,20 300,120 470,76 S780,24 940,70 S1120,110 1200,64 L1200,160 L0,160Z" fill="currentColor" opacity=".45" />
      <path d="M0,104 C140,66 320,150 500,108 S820,70 980,112 S1140,132 1200,100 L1200,160 L0,160Z" fill="currentColor" opacity=".7" />
    </svg>
  )
}

/** Four-point sparkle. */
export function Sparkle({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden="true">
      <path d="M12,0 C12.8,7.5 16.5,11.2 24,12 C16.5,12.8 12.8,16.5 12,24 C11.2,16.5 7.5,12.8 0,12 C7.5,11.2 11.2,7.5 12,0Z" fill="currentColor" />
    </svg>
  )
}

/** The half-sun, half-grape mark next to the wordmark. */
export function LogoMark({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <span
      className={`inline-block shrink-0 rounded-full ring-2 ring-ink/10 ${className}`}
      style={{ background: "linear-gradient(90deg, #ffc53d 50%, #7b4fc4 50%)" }}
      aria-hidden="true"
    />
  )
}

/** Highlight words: yellow on a tilted ink slab. `animate` makes it swing in with a reveal. */
export function Slab({ children, className = "", animate = false }: { children: ReactNode; className?: string; animate?: boolean }) {
  return <span className={`slab ${animate ? "slab-in" : ""} ${className}`}>{children}</span>
}

export type Tone = "lav" | "yellow" | "mint" | "peach" | "blue"

/** Tile background, the text colour that reads on it, and a solid dot in the same family. */
export const tones: Record<Tone, { tile: string; text: string; dot: string; blob: string }> = {
  lav: { tile: "bg-t-lav", text: "text-a-purple", dot: "bg-grape-2", blob: "text-grape-2/20" },
  yellow: { tile: "bg-t-yellow", text: "text-a-amber", dot: "bg-sun", blob: "text-sun/45" },
  mint: { tile: "bg-t-mint", text: "text-a-green", dot: "bg-leaf", blob: "text-leaf/20" },
  peach: { tile: "bg-t-peach", text: "text-a-orange", dot: "bg-tang", blob: "text-tang/20" },
  blue: { tile: "bg-t-blue", text: "text-a-blue", dot: "bg-[#5b6ee8]", blob: "text-[#5b6ee8]/20" },
}
export const toneOrder: Tone[] = ["lav", "yellow", "mint", "peach", "blue"]
