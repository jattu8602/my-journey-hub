import { Award, BookOpen, Code2, Flame, House, LayoutGrid, Mail, Palette, PenLine, Route, Star, Trophy, UserRound, Zap, type LucideIcon } from "lucide-react"

/** Home-page sections, in order. The sidebar, the command palette and the scroll-spy share this. */
export const sections: { id: string; label: string; icon: LucideIcon }[] = [
  { id: "hero", label: "Overview", icon: House },
  { id: "about", label: "About", icon: UserRound },
  { id: "flagship", label: "Outlawed 2.0", icon: Star },
  { id: "projects", label: "More builds", icon: LayoutGrid },
  { id: "journey", label: "Journey", icon: Route },
  { id: "honors", label: "Wins", icon: Trophy },
  { id: "stack", label: "Toolkit", icon: Zap },
  { id: "writing", label: "Writing", icon: PenLine },
  { id: "certifications", label: "Receipts", icon: Award },
  { id: "contact", label: "Say hello", icon: Mail },
]

export const pages: { to: string; label: string; icon: LucideIcon; match: RegExp }[] = [
  { to: "/blogs", label: "Blog", icon: BookOpen, match: /^\/blog/ },
  { to: "/code", label: "Code", icon: Code2, match: /^\/code/ },
  { to: "/design", label: "Design system", icon: Palette, match: /^\/design/ },
  { to: "/dragon", label: "Dragon", icon: Flame, match: /^\/dragon/ },
]

/** Scroll to a home-page section, travelling to the home page first when needed. */
export function goSection(id: string) {
  if (window.location.pathname === "/") {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    history.replaceState(null, "", id === "hero" ? "/" : `/#${id}`)
  } else {
    window.dispatchEvent(new CustomEvent("route-go", { detail: id === "hero" ? "/" : `/#${id}` }))
  }
}
