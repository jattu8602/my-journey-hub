import { useState } from "react"
import { ArrowUpRight, Check, Copy } from "lucide-react"
import { SiGithub, SiLeetcode, SiX, SiYoutube } from "react-icons/si"
import { FaLinkedin } from "react-icons/fa"
import { Link } from "react-router-dom"
import { profile } from "@/data/portfolio"
import { Chip } from "./Chip"

const links = [
  { href: profile.links.github, icon: SiGithub, label: "GitHub", handle: "@jattu8602" },
  { href: profile.links.linkedin, icon: FaLinkedin, label: "LinkedIn", handle: "Nitesh Chourasiya" },
  { href: profile.links.x, icon: SiX, label: "X", handle: "@JatinTurbo" },
  { href: profile.links.youtube, icon: SiYoutube, label: "YouTube", handle: "@justincodes" },
  { href: profile.links.leetcode, icon: SiLeetcode, label: "LeetCode", handle: "chaurasiyanitesh" },
]

export function Contact() {
  const [copied, setCopied] = useState(false)
  const [awake, setAwake] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 max-w-7xl mx-auto px-6 md:px-10 pt-14 md:pt-20 pb-32">
      <div className="relative -mx-6 md:-mx-10 mb-8 overflow-hidden" aria-hidden="true">
        <p data-drift="-0.55" className="whitespace-nowrap font-wide font-black uppercase leading-none text-[clamp(4rem,15vw,13rem)] text-outline will-change-transform">
          Let's build <span className="text-accent [-webkit-text-stroke:0]">something</span> people use
        </p>
      </div>
      <div className="reveal relative overflow-hidden rounded-[2rem] border border-border bg-card px-6 py-14 md:px-14 md:py-20">
        <div className="absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" aria-hidden="true" />
        <div className="absolute -bottom-40 -right-24 w-[480px] h-[480px] rounded-full bg-accent/25 blur-[120px]" aria-hidden="true" />

        <div className="relative grid lg:grid-cols-[1fr_auto] gap-10 items-end">
          <div>
            <p className="font-jp text-sm tracking-[0.2em] text-accent" aria-hidden="true">またね</p>
            <h2 className="mt-3 font-wide font-black uppercase leading-[0.98] tracking-tight text-[clamp(2.2rem,6.4vw,5rem)]">
              Got an idea<br />worth <span className="text-grad">shipping?</span>
            </h2>
            <p className="mt-5 max-w-xl text-muted-foreground text-base md:text-lg leading-relaxed">
              I'm open for roles and interesting problems. The fastest way to reach me is email.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href={`mailto:${profile.email}`} data-magnetic className="group inline-flex items-center gap-2.5 rounded-full bg-accent text-ink font-mono text-sm font-bold px-6 py-3.5">
                {profile.email}
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <button onClick={copy} data-cursor="Copy" className="inline-flex items-center gap-2 rounded-full border border-border bg-background font-mono text-sm font-bold px-5 py-3.5 transition-colors hover:border-accent" aria-live="polite">
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-accent" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>

          <button
            type="button"
            onPointerEnter={() => setAwake(true)}
            onPointerLeave={() => setAwake(false)}
            onFocus={() => setAwake(true)}
            onBlur={() => setAwake(false)}
            onClick={() => setAwake((a) => !a)}
            className="relative justify-self-start lg:justify-self-end w-28 md:w-36 rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            aria-label="Chip the mascot, napping. Hover to wake."
          >
            <Chip mood={awake ? "happy" : "sleep"} className={`w-full h-auto transition-transform duration-300 ${awake ? "-translate-y-2 rotate-6" : ""}`} />
            {!awake && ["z", "z", "Z"].map((z, i) => (
              <span key={i} className="absolute font-mono font-bold text-cyan opacity-0 animate-[zzz_2.4s_ease-in-out_infinite]" style={{ right: `${-6 - i * 10}px`, top: `${6 - i * 12}px`, fontSize: `${12 + i * 3}px`, animationDelay: `${i * 0.8}s` }} aria-hidden="true">{z}</span>
            ))}
            {awake && <span className="animate-pop origin-bottom-right absolute right-[70%] bottom-[88%] whitespace-nowrap rounded-full rounded-br-sm bg-foreground text-background font-mono text-[11px] font-bold px-3 py-1.5">oh hi. email him!</span>}
          </button>
        </div>

        <ul className="relative mt-12 grid sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {links.map(({ href, icon: Icon, label, handle }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 rounded-2xl border border-border bg-background/60 px-4 py-3.5 transition-colors hover:border-accent">
                <Icon className="w-4 h-4 shrink-0 text-muted-foreground transition-colors group-hover:text-accent" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block font-semibold text-sm leading-tight">{label}</span>
                  <span className="block font-mono text-[10.5px] text-muted-foreground truncate">{handle}</span>
                </span>
                <ArrowUpRight className="ml-auto w-4 h-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <footer className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] text-muted-foreground">
        <span>© {new Date().getFullYear()} Nitesh Chourasiya. Designed and built in Bhopal.</span>
        <nav className="flex items-center gap-5" aria-label="More pages">
          <Link to="/blogs" className="hover:text-accent transition-colors">Blog</Link>
          <Link to="/code" className="hover:text-accent transition-colors">Code</Link>
          <Link to="/design" className="hover:text-accent transition-colors">Gazette</Link>
          <Link to="/dragon" className="hover:text-accent transition-colors">Dragon</Link>
        </nav>
      </footer>
    </section>
  )
}
