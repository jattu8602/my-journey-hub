import type { IconType } from "react-icons"
import {
  SiArduino, SiCplusplus, SiDjango, SiDocker, SiEspressif, SiFirebase, SiFlutter, SiGithubactions, SiGooglecloud, SiGooglegemini,
  SiGreensock, SiLinux, SiMongodb, SiMysql, SiNextdotjs, SiNodedotjs, SiPrisma, SiPython, SiReact, SiShadcnui, SiTailwindcss,
  SiThreedotjs, SiTypescript, SiVercel,
} from "react-icons/si"
import { FaAws } from "react-icons/fa"
import { SectionHeader } from "./SectionHeader"

// `color: null` means the brand mark is monochrome and should follow the text colour.
const groups: { name: string; jp: string; items: [string, IconType, string | null][] }[] = [
  { name: "Frontend", jp: "フロント", items: [["React", SiReact, "#61DAFB"], ["Next.js", SiNextdotjs, null], ["TypeScript", SiTypescript, "#3178C6"], ["Tailwind", SiTailwindcss, "#06B6D4"], ["GSAP", SiGreensock, "#88CE02"], ["Three.js", SiThreedotjs, null], ["shadcn/ui", SiShadcnui, null]] },
  { name: "Backend", jp: "バック", items: [["Node.js", SiNodedotjs, "#5FA04E"], ["Python", SiPython, "#3776AB"], ["Django", SiDjango, null], ["Prisma", SiPrisma, null], ["MongoDB", SiMongodb, "#47A248"], ["MySQL", SiMysql, "#4479A1"], ["Firebase", SiFirebase, "#FFCA28"]] },
  { name: "Mobile", jp: "モバイル", items: [["React Native", SiReact, "#61DAFB"], ["Flutter", SiFlutter, "#45B7F0"]] },
  { name: "Cloud & DevOps", jp: "クラウド", items: [["Google Cloud", SiGooglecloud, "#4285F4"], ["AWS", FaAws, "#FF9900"], ["Docker", SiDocker, "#2496ED"], ["GitHub Actions", SiGithubactions, "#2088FF"], ["Vercel", SiVercel, null], ["Linux", SiLinux, "#FCC624"]] },
  { name: "Hardware & AI", jp: "ハード", items: [["ESP32", SiEspressif, "#E7352C"], ["Arduino", SiArduino, "#00878F"], ["C / C++", SiCplusplus, "#659AD2"], ["Gemini AI", SiGooglegemini, "#8E75B2"]] },
]

export function Loadout() {
  let n = 0
  return (
    <section id="stack" className="scroll-mt-24 max-w-7xl mx-auto px-6 md:px-10 py-14 md:py-20">
      <SectionHeader index="06" title="Loadout" jp="装備">
        The tools I reach for, grouped by where they sit in the stack.
      </SectionHeader>

      <div className="rounded-3xl border border-border bg-card divide-y divide-border">
        {groups.map((g) => (
          <div key={g.name} className="reveal grid md:grid-cols-[13rem_1fr] gap-3 md:gap-6 px-5 md:px-8 py-5 md:py-6">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-accent">{g.name}</p>
              <p className="font-jp text-xs text-muted-foreground mt-1" aria-hidden="true">{g.jp}</p>
            </div>
            <ul className="flex flex-wrap gap-2">
              {g.items.map(([label, Icon, color]) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-secondary px-3.5 py-2 text-sm font-semibold transition-transform duration-200 hover:-translate-y-1 hover:border-foreground/30 cursor-default animate-[tilewave_6s_ease-in-out_infinite]"
                  style={{ animationDelay: `${n++ * 0.12}s` }}
                >
                  <Icon className="w-4 h-4" style={color ? { color } : undefined} aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
