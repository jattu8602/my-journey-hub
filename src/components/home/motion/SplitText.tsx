import type { CSSProperties } from "react"

/**
 * Renders text one masked character at a time. The characters rise into place when an ancestor
 * gets `.is-in` (scroll reveal) or `.is-ready` (page boot). With `gradient`, each character shows
 * its own slice of one continuous accent gradient, which keeps the gradient intact while the
 * characters move independently.
 */
export function SplitText({ text, className = "", gradient = false, delay = 0 }: { text: string; className?: string; gradient?: boolean; delay?: number }) {
  const chars = [...text]
  const last = Math.max(1, chars.length - 1)
  return (
    <span className={`split ${className}`} aria-label={text} role="text" style={{ "--split-delay": `${delay}ms` } as CSSProperties}>
      {chars.map((c, i) => (
        <span key={i} className="split-mask" aria-hidden="true">
          <span
            className={`split-char ${gradient ? "split-gradient" : ""}`}
            style={{ "--i": i, ...(gradient ? { backgroundSize: `${chars.length * 100}% 100%`, backgroundPosition: `${(i / last) * 100}% 0` } : {}) } as CSSProperties}
          >
            {c === " " ? "\u00A0" : c}
          </span>
        </span>
      ))}
    </span>
  )
}
