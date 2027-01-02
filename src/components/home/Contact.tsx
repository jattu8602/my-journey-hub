import { useState } from "react"
import { ArrowUpRight, Check, Copy } from "lucide-react"
import { SiGithub, SiLeetcode, SiX, SiYoutube } from "react-icons/si"
import { FaLinkedin } from "react-icons/fa"
import { profile } from "@/data/portfolio"
import { Jugnu } from "@/components/ol/Jugnu"
import { Slab, Sparkle, Waves } from "@/components/ol/bits"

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
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-20 px-5 pb-14 pt-14 md:px-10 md:pb-20 md:pt-20">
      <div className="relative -mx-5 mb-8 overflow-hidden md:-mx-10" aria-hidden="true">
        <p data-drift="-0.5" className="whitespace-nowrap font-display font-black leading-none text-ink/10 will-change-transform text-[clamp(4rem,13vw,11rem)]">
          Let's build <span className="text-grape-2">something</span> people use
        </p>
      </div>

      <div className="tile reveal bg-lav px-6 py-12 md:px-14 md:py-16">
        <Waves className="inset-x-0 bottom-0 h-28 w-full text-lav2" />
        <Sparkle className="absolute right-[30%] top-10 w-5 text-sun animate-twinkle" />
        <Sparkle className="absolute left-[46%] top-24 w-3.5 text-grape-2 animate-twinkle" style={{ animationDelay: "-1.4s" }} />

        <div className="relative grid items-end gap-10 lg:grid-cols-[1fr_auto]">
          <div>
            <span className="tag bg-paper/70 text-a-purple">Say hello</span>
            <h2 className="mt-5 font-display font-black leading-[1.04] text-[clamp(2.2rem,6vw,4.4rem)]">
              Got an idea<br />worth <Slab animate>shipping?</Slab>
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink md:text-lg">
              I'm open for roles and interesting problems. The fastest way to reach me is email.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href={`mailto:${profile.email}`} data-magnetic className="btn btn-primary group max-w-full">
                <span className="truncate">{profile.email}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <button onClick={copy} data-cursor="Copy" className="btn bg-paper text-ink hover:bg-card" aria-live="polite">
                {copied ? <Check className="h-4 w-4 text-leaf" /> : <Copy className="h-4 w-4" />}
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
            className="relative w-32 justify-self-start rounded-3xl md:w-44 lg:justify-self-end"
            aria-label="Jugnu the firefly, napping. Hover to wake him."
          >
            <Jugnu mood={awake ? "happy" : "sleep"} wave={awake} className={`h-auto w-full transition-transform duration-300 ${awake ? "-translate-y-2" : ""}`} />
            {!awake && ["z", "z", "Z"].map((z, i) => (
              <span key={i} className="absolute animate-[zzz_2.4s_ease-in-out_infinite] font-display font-black text-grape opacity-0 dark:text-a-purple" style={{ right: `${2 - i * 10}px`, top: `${14 - i * 14}px`, fontSize: `${13 + i * 4}px`, animationDelay: `${i * 0.8}s` }} aria-hidden="true">{z}</span>
            ))}
            {awake && <span className="absolute bottom-[92%] right-[58%] origin-bottom-right whitespace-nowrap rounded-full rounded-br-md bg-pill px-3.5 py-2 font-display text-[13px] font-bold text-pill-fg animate-pop">oh hi. email him!</span>}
          </button>
        </div>

        <ul className="relative mt-12 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          {links.map(({ href, icon: Icon, label, handle }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 rounded-full bg-paper px-4 py-3 transition-transform duration-300 hover:-translate-y-0.5">
                <Icon className="h-4 w-4 shrink-0 text-ink2 transition-colors group-hover:text-a-purple" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block font-display text-sm font-bold leading-tight">{label}</span>
                  <span className="block truncate text-[11.5px] text-ink2">{handle}</span>
                </span>
                <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-ink2 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
