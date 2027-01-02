import { lazy, Suspense, useCallback, useEffect, useState } from "react"
import { Link, Outlet, useLocation } from "react-router-dom"
import { Menu, Moon, Search, Sun } from "lucide-react"
import { SiGithub, SiLeetcode, SiX, SiYoutube } from "react-icons/si"
import { FaLinkedin } from "react-icons/fa"
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet"
import { useLenis } from "@/hooks/useLenis"
import { useScrollProgress } from "@/hooks/useScrollProgress"
import { profile } from "@/data/portfolio"
import { goSection, pages, sections } from "@/lib/nav"
import { Jugnu } from "@/components/ol/Jugnu"
import { LogoMark } from "@/components/ol/bits"
import { Cursor } from "@/components/home/motion/Cursor"

// The palette (and the dialog code it pulls in) is only downloaded the first time it is opened.
const CommandMenu = lazy(() => import("@/components/home/motion/CommandMenu"))

const socials = [
  { href: profile.links.github, icon: SiGithub, label: "GitHub" },
  { href: profile.links.linkedin, icon: FaLinkedin, label: "LinkedIn" },
  { href: profile.links.x, icon: SiX, label: "X" },
  { href: profile.links.youtube, icon: SiYoutube, label: "YouTube" },
  { href: profile.links.leetcode, icon: SiLeetcode, label: "LeetCode" },
]

const jugnuTips = [
  "my build buddy",
  "Ctrl K jumps anywhere",
  "try throwing the Toolkit bubbles",
  "the moon flips the lights",
  "PRs welcome!",
]

function useTheme() {
  const [theme, setTheme] = useState<"light" | "dark">(() =>
    typeof document !== "undefined" && document.documentElement.classList.contains("dark") ? "dark" : "light",
  )
  const toggle = useCallback(() => {
    const next = document.documentElement.classList.contains("dark") ? "light" : "dark"
    setTheme(next)
    document.documentElement.classList.toggle("dark", next === "dark")
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "dark" ? "#14121c" : "#cdc1ee")
    try {
      localStorage.setItem("theme", next)
    } catch {
      /* private mode: the choice just won't persist */
    }
  }, [])
  // The command palette asks for a theme change through this event.
  useEffect(() => {
    window.addEventListener("toggle-theme", toggle)
    return () => window.removeEventListener("toggle-theme", toggle)
  }, [toggle])
  return [theme, toggle] as const
}

function SideNav({ active, pathname, onNavigate }: { active: string; pathname: string; onNavigate?: () => void }) {
  const [tip, setTip] = useState(0)
  const home = pathname === "/"
  return (
    <div className="flex h-full flex-col">
      <Link to="/" onClick={onNavigate} className="flex items-center gap-2.5 px-2 rounded-full w-fit" aria-label="Nitesh Chourasiya, home">
        <LogoMark />
        <span className="font-display font-black text-[22px] tracking-tight leading-none">NITESH</span>
      </Link>

      <button
        type="button"
        onClick={() => setTip((t) => (t + 1) % jugnuTips.length)}
        className="group mt-5 flex w-full items-center gap-3 rounded-[1.25rem] bg-grape px-3 py-2.5 text-left text-cream transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.98] dark:bg-grape-2"
        aria-label="Jugnu the firefly. Tap for a tip."
        data-cursor="Poke"
      >
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-cream/15">
          <Jugnu shadow={false} className="h-11 w-auto transition-transform duration-300 group-hover:scale-110" />
        </span>
        <span className="min-w-0">
          <span className="block font-display text-[15px] font-bold leading-tight">Meet Jugnu,</span>
          <span key={tip} className="block animate-fade-in text-[12.5px] leading-snug text-cream/80">{jugnuTips[tip]}</span>
        </span>
      </button>

      <nav className="mt-4 -mx-1 flex-1 overflow-y-auto px-1 pb-2" aria-label="Sections and pages" data-lenis-prevent>
        <ul className="space-y-0.5">
          {sections.map((s) => (
            <li key={s.id}>
              <a
                href={s.id === "hero" ? "/" : `/#${s.id}`}
                className="side-link"
                data-active={home && active === s.id}
                aria-current={home && active === s.id ? "true" : undefined}
                onClick={(e) => {
                  onNavigate?.()
                  if (e.metaKey || e.ctrlKey || e.shiftKey) return
                  e.preventDefault()
                  goSection(s.id)
                }}
              >
                <s.icon aria-hidden="true" />
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="eyebrow mt-5 mb-1.5 px-3.5 text-ink3">More pages</p>
        <ul className="space-y-0.5">
          {pages.map((p) => (
            <li key={p.to}>
              <Link to={p.to} className="side-link" data-active={p.match.test(pathname)} aria-current={p.match.test(pathname) ? "page" : undefined} onClick={onNavigate}>
                <p.icon aria-hidden="true" />
                {p.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex items-center gap-0.5 pt-3">
        {socials.map(({ href, icon: Icon, label }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="top-icon h-9 w-9">
            <Icon className="h-4 w-4" />
          </a>
        ))}
      </div>
    </div>
  )
}

/** Every page lives inside this frame: lavender backdrop, sidebar, and a cream panel with a top bar. */
export default function AppShell() {
  useLenis()
  const { pathname } = useLocation()
  const progress = useScrollProgress()
  const [theme, toggleTheme] = useTheme()
  const [active, setActive] = useState("hero")
  const [menu, setMenu] = useState(false)
  const [palette, setPalette] = useState<{ loaded: boolean; open: boolean }>({ loaded: false, open: false })

  // Highlight whichever home-page section is crossing the middle of the viewport.
  useEffect(() => {
    if (pathname !== "/") return
    setActive("hero")
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    )
    sections.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [pathname])

  useEffect(() => {
    const open = () => setPalette({ loaded: true, open: true })
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setPalette((p) => ({ loaded: true, open: !p.open }))
      }
    }
    window.addEventListener("keydown", onKey)
    window.addEventListener("open-command", open)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("open-command", open)
    }
  }, [])

  const openPalette = () => setPalette({ loaded: true, open: true })

  return (
    <div className="min-h-screen text-foreground font-body antialiased">
      <div className="fixed top-0 inset-x-0 z-[60] h-[3px]" aria-hidden="true">
        <div className="h-full origin-left bg-gradient-to-r from-grape-2 to-sun" style={{ transform: `scaleX(${progress})` }} />
      </div>

      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[264px] px-4 pb-4 pt-6 lg:block">
        <SideNav active={active} pathname={pathname} />
      </aside>

      <div className="lg:pl-[264px]">
        <div className="shell-panel m-2 flex min-h-[calc(100vh-1rem)] flex-col sm:m-3 sm:min-h-[calc(100vh-1.5rem)] lg:ml-0">
          <header className="sticky top-0 z-40 flex items-center gap-2 bg-paper/85 px-3 py-2.5 backdrop-blur-md sm:px-5">
            <button type="button" className="top-icon lg:hidden" onClick={() => setMenu(true)} aria-label="Open menu">
              <Menu className="h-5 w-5" />
            </button>
            <Link to="/" className="flex items-center gap-2 lg:hidden" aria-label="Nitesh Chourasiya, home">
              <LogoMark className="h-6 w-6" />
              <span className="font-display text-lg font-black leading-none tracking-tight">NITESH</span>
            </Link>

            <button
              type="button"
              onClick={openPalette}
              className="ml-auto flex h-10 items-center gap-2.5 rounded-full bg-paper2 px-3 text-sm text-ink2 transition-colors hover:text-ink sm:px-4 lg:ml-0 lg:w-[300px]"
              aria-label="Search sections, projects and posts"
              aria-keyshortcuts="Control+K Meta+K"
            >
              <Search className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">Search NITESH</span>
              <kbd className="ml-auto hidden rounded-md border border-line bg-paper px-1.5 py-0.5 font-mono text-[10px] text-ink3 lg:inline">Ctrl K</kbd>
            </button>

            <div className="flex items-center gap-1.5 lg:ml-auto">
              <button type="button" onClick={toggleTheme} className="top-icon" aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}>
                {theme === "dark" ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
              </button>
              <a
                href={`mailto:${profile.email}`}
                className="hidden items-center gap-2 rounded-full bg-pill px-4 py-2.5 font-display text-[13.5px] font-bold leading-none text-pill-fg sm:inline-flex"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inset-0 rounded-full bg-leaf animate-ping-soft" />
                  <span className="relative h-2 w-2 rounded-full bg-leaf" />
                </span>
                {profile.status}
              </a>
            </div>
          </header>

          <div className="flex-1">
            <Suspense fallback={<div className="min-h-[70vh]" />}>
              <Outlet />
            </Suspense>
          </div>

          <footer className="flex flex-col items-center justify-between gap-3 border-t border-line px-5 py-5 text-[13px] text-ink2 sm:flex-row md:px-10">
            <span className="flex items-center gap-2.5">
              <Jugnu mood="sleep" shadow={false} className="h-9 w-auto" />
              © {new Date().getFullYear()} Nitesh Chourasiya. Designed and built in Bhopal.
            </span>
            <nav className="flex items-center gap-5 font-semibold" aria-label="More pages">
              {pages.map((p) => <Link key={p.to} to={p.to} className="transition-colors hover:text-a-purple">{p.label}</Link>)}
            </nav>
          </footer>
        </div>
      </div>

      <Sheet open={menu} onOpenChange={setMenu}>
        <SheetContent side="left" className="w-[290px] border-0 bg-lav p-4 pt-6 dark:bg-[#14121c]">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <SheetDescription className="sr-only">Jump to a section or another page.</SheetDescription>
          <SideNav active={active} pathname={pathname} onNavigate={() => setMenu(false)} />
        </SheetContent>
      </Sheet>

      <Cursor />
      {palette.loaded && (
        <Suspense fallback={null}>
          <CommandMenu open={palette.open} onOpenChange={(open) => setPalette({ loaded: true, open })} />
        </Suspense>
      )}
    </div>
  )
}
