import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { House, UserRound, FolderGit2, Route, Trophy, Mail, Sun, Moon, PenLine } from "lucide-react"
import { SiGithub } from "react-icons/si"
import { FaLinkedin } from "react-icons/fa"

const sections = [
  { id: "hero", icon: House, label: "Home" },
  { id: "about", icon: UserRound, label: "About" },
  { id: "projects", icon: FolderGit2, label: "Shipped" },
  { id: "journey", icon: Route, label: "Journey" },
  { id: "honors", icon: Trophy, label: "Battle record" },
  { id: "contact", icon: Mail, label: "Contact" },
]

const socials = [
  { href: "https://github.com/jattu8602", icon: SiGithub, label: "GitHub" },
  { href: "https://www.linkedin.com/in/nitesh-chourasiya-a66715292/", icon: FaLinkedin, label: "LinkedIn" },
]

const item = "relative flex items-center justify-center rounded-full p-2.5 text-muted-foreground transition-colors hover:text-foreground hover:bg-secondary cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"

function Tip({ children }: { children: string }) {
  return (
    <span className="pointer-events-none absolute bottom-full mb-3 left-1/2 -translate-x-1/2 scale-90 opacity-0 transition-all duration-200 group-hover/tip:opacity-100 group-hover/tip:scale-100 group-focus-within/tip:opacity-100 rounded-md bg-foreground text-background font-mono text-[10px] font-bold px-2 py-1 whitespace-nowrap">
      {children}
    </span>
  )
}

export function Dock() {
  const [theme, setTheme] = useState<"light" | "dark">(() =>
    typeof document !== "undefined" && document.documentElement.classList.contains("dark") ? "dark" : "light",
  )
  const [active, setActive] = useState("hero")

  // Highlight whichever section is crossing the middle of the viewport.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    )
    sections.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark"
    setTheme(next)
    document.documentElement.classList.toggle("dark", next === "dark")
    try {
      localStorage.setItem("theme", next)
    } catch {
      /* private mode: the choice just won't persist */
    }
  }

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })

  return (
    <nav className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 max-w-[calc(100vw-1.5rem)]" aria-label="Page sections">
      <div className="flex items-center gap-0.5 rounded-full border border-border bg-card/80 backdrop-blur-xl px-2 py-1.5 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.6)]">
        {sections.map((s) => (
          <div key={s.id} className="relative group/tip">
            <button onClick={() => scrollTo(s.id)} className={`${item} ${active === s.id ? "!text-ink bg-accent hover:bg-accent" : ""}`} aria-label={s.label} aria-current={active === s.id ? "true" : undefined}>
              <s.icon className="w-4 h-4" />
            </button>
            <Tip>{s.label}</Tip>
          </div>
        ))}

        <span className="w-px h-5 bg-border mx-1" />

        <div className="relative group/tip">
          <Link to="/blogs" className={item} aria-label="Blog"><PenLine className="w-4 h-4" /></Link>
          <Tip>Blog</Tip>
        </div>
        {socials.map((s) => (
          <div key={s.label} className="relative group/tip hidden sm:block">
            <a href={s.href} target="_blank" rel="noopener noreferrer" className={item} aria-label={s.label}><s.icon className="w-4 h-4" /></a>
            <Tip>{s.label}</Tip>
          </div>
        ))}

        <span className="w-px h-5 bg-border mx-1" />

        <div className="relative group/tip">
          <button onClick={toggleTheme} className={item} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}>
            {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <Tip>Theme</Tip>
        </div>
      </div>
    </nav>
  )
}
