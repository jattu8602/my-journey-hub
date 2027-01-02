import { useState } from "react";
import { ArrowUpRight, Check, Copy, Hammer, Sparkles, Trophy } from "lucide-react";
import { Jugnu, type JugnuMood } from "@/components/ol/Jugnu";
import { LogoMark, Slab, Sparkle, Wave, Waves, toneOrder, tones } from "@/components/ol/bits";
import { SectionHeader } from "@/components/home/SectionHeader";
import { useReveal } from "@/hooks/useReveal";

const surfaces = [
  { name: "Lavender", token: "--lav", light: "#cdc1ee", dark: "#2a1f40", use: "Backdrop behind the panel" },
  { name: "Paper", token: "--paper", light: "#fdfbf6", dark: "#1c1826", use: "The panel everything sits on" },
  { name: "Paper 2", token: "--paper2", light: "#f4f0e7", dark: "#262132", use: "Inputs, chips, quiet fills" },
  { name: "Line", token: "--line", light: "#e6decd", dark: "#3a3150", use: "Hairlines and card borders" },
  { name: "Ink", token: "--ink", light: "#1b1626", dark: "#f6f1e7", use: "Text and the highlight slab" },
  { name: "Ink 2", token: "--ink2", light: "#575064", dark: "#bdb5c6", use: "Secondary text" },
];

const brand = [
  { name: "Grape", hex: "#5a2f8f", use: "Primary buttons, the wave card", fg: "#fdfbf6" },
  { name: "Grape 2", hex: "#7b4fc4", use: "Dots, rails, accents", fg: "#fdfbf6" },
  { name: "Sun", hex: "#ffc53d", use: "Highlight text, Jugnu's lantern", fg: "#1b1626" },
  { name: "Tangerine", hex: "#f47b2f", use: "Dotted connectors, headphones", fg: "#1b1626" },
  { name: "Mint", hex: "#bfe3d0", use: "Wings, soft tiles", fg: "#1b1626" },
  { name: "Leaf", hex: "#2fa36b", use: "Live dots, success", fg: "#fdfbf6" },
];

const moods: { mood: JugnuMood; wave?: boolean; name: string; where: string }[] = [
  { mood: "happy", wave: true, name: "Waving", where: "Hero, page headers, sign-offs" },
  { mood: "happy", name: "Watching", where: "Follows your pointer with his eyes" },
  { mood: "wow", name: "Surprised", where: "404, empty searches, errors" },
  { mood: "sleep", name: "Napping", where: "Footer and the contact card" },
];

const motion = [
  { title: "Reveal", text: "Sections rise 26px and fade in once, the first time they enter the viewport.", icon: Sparkles },
  { title: "Slab pop", text: "The highlighted word in a headline lands late with a small overshoot.", icon: Hammer },
  { title: "Marching dots", text: "Dotted connectors drift along their own length, 0.9s a cycle.", icon: Trophy },
];

function Swatch({ name, hex, use, fg, token }: { name: string; hex: string; use: string; fg?: string; token?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch { /* clipboard unavailable */ }
  };
  return (
    <button type="button" onClick={copy} data-cursor="Copy" className="card-ol lift group flex h-full flex-col items-stretch justify-start overflow-hidden text-left" aria-label={`${name}, ${hex}. Copy the colour code.`}>
      <span className="relative block h-24 shrink-0" style={{ background: token ? `hsl(var(${token}))` : hex }}>
        <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-black/15 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" style={{ color: fg }}>
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
        </span>
      </span>
      <span className="block p-4">
        <span className="flex items-baseline justify-between gap-2">
          <span className="font-display text-base font-extrabold">{name}</span>
          <span className="font-mono text-[11px] text-ink2">{copied ? "copied" : hex}</span>
        </span>
        <span className="mt-1 block text-[13px] leading-snug text-ink2">{use}</span>
      </span>
    </button>
  );
}

const Design = () => {
  useReveal();
  const dark = typeof document !== "undefined" && document.documentElement.classList.contains("dark");

  return (
    <main className="mx-auto max-w-6xl px-5 pb-16 pt-8 md:px-10 md:pt-12">
      <header className="tile bg-lav px-6 py-9 md:px-10 md:py-12">
        <Wave className="right-0 top-0 w-64 text-lav2" />
        <Waves className="inset-x-0 bottom-0 h-20 w-full text-lav2" />
        <div className="relative grid items-center gap-6 md:grid-cols-[1fr_auto]">
          <div>
            <span className="tag bg-paper/70 text-a-purple">Design system</span>
            <h1 className="mt-5 font-display font-black leading-[1.04] text-[clamp(2.3rem,6vw,4.2rem)]">
              How this site is <Slab>put together</Slab>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink md:text-lg">
              The colours, type, components and the firefly behind this portfolio. It is the same language I designed for
              Outlawed 2.0, turned on myself.
            </p>
          </div>
          <Jugnu wave track className="hidden h-44 w-auto md:block" />
        </div>
      </header>

      {/* colour */}
      <section className="pt-14 md:pt-20">
        <SectionHeader index="01" label="Colour" title={<>Cream on <Slab animate>lavender</Slab></>}>
          A warm paper panel floating on lavender, with grape for actions and sun for emphasis. Tap a swatch to copy its code.
        </SectionHeader>
        <h3 className="eyebrow mb-3 text-a-purple">Surfaces · follow the theme</h3>
        <div className="reveal grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-6">
          {surfaces.map((s) => <Swatch key={s.name} name={s.name} hex={dark ? s.dark : s.light} use={s.use} token={s.token} />)}
        </div>
        <h3 className="eyebrow mb-3 mt-9 text-a-purple">Brand · the same in both themes</h3>
        <div className="reveal grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-6">
          {brand.map((s) => <Swatch key={s.name} {...s} />)}
        </div>
        <h3 className="eyebrow mb-3 mt-9 text-a-purple">Tints · a tile colour and the text that sits on it</h3>
        <div className="reveal grid grid-cols-2 gap-3 md:grid-cols-5 md:gap-4">
          {toneOrder.map((key) => {
            const t = tones[key];
            return (
              <div key={key} className={`tile ${t.tile} p-5`}>
                <Wave className={`right-0 top-0 w-20 ${t.blob}`} />
                <p className={`font-display text-3xl font-black leading-none ${t.text}`}>Aa</p>
                <p className={`eyebrow mt-3 ${t.text}`}>{key}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* type */}
      <section className="pt-14 md:pt-20">
        <SectionHeader index="02" label="Type" dots="text-grape-2" title={<>Three <Slab animate>voices</Slab></>}>
          A chunky display face for headlines, a calm sans for reading, and a mono for labels and numbers.
        </SectionHeader>
        <div className="reveal grid gap-4 md:gap-5 lg:grid-cols-3">
          <div className="card-ol p-6 md:p-7">
            <span className="tag bg-t-lav text-a-purple">Display · Gabarito</span>
            <p className="mt-5 font-display text-6xl font-black leading-none">Ship it.</p>
            <p className="mt-4 font-display text-xl font-extrabold">Headlines, numbers, buttons</p>
            <p className="mt-1 font-mono text-[11px] text-ink2">800–900 · tight leading</p>
          </div>
          <div className="card-ol p-6 md:p-7">
            <span className="tag bg-t-mint text-a-green">Body · Figtree</span>
            <p className="mt-5 text-lg leading-relaxed">
              I build products people actually use: web platforms, mobile apps and the hardware behind them.
            </p>
            <p className="mt-4 font-display text-xl font-extrabold">Paragraphs and UI</p>
            <p className="mt-1 font-mono text-[11px] text-ink2">400–700 · 1.6 line height</p>
          </div>
          <div className="card-ol p-6 md:p-7">
            <span className="tag bg-t-yellow text-a-amber">Mono · JetBrains Mono</span>
            <p className="mt-5 font-mono text-2xl font-bold">01 / 08</p>
            <p className="eyebrow mt-3 text-ink2">Eyebrow label</p>
            <p className="mt-4 font-display text-xl font-extrabold">Labels, counters, code</p>
            <p className="mt-1 font-mono text-[11px] text-ink2">uppercase · 0.14em tracking</p>
          </div>
        </div>
      </section>

      {/* components */}
      <section className="pt-14 md:pt-20">
        <SectionHeader index="03" label="Components" dots="text-leaf" title={<>The <Slab animate>parts bin</Slab></>}>
          Every page on this site is built from these.
        </SectionHeader>
        <div className="reveal grid gap-4 md:gap-5 lg:grid-cols-2">
          <div className="card-ol p-6 md:p-7">
            <h3 className="eyebrow text-a-purple">Buttons</h3>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button type="button" className="btn btn-primary">Primary <ArrowUpRight className="h-4 w-4" /></button>
              <button type="button" className="btn btn-ghost">Secondary</button>
              <button type="button" className="btn btn-sun">Sun</button>
              <button type="button" className="btn btn-primary btn-sm">Small</button>
            </div>
            <h3 className="eyebrow mt-8 text-a-purple">Tags and chips</h3>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {toneOrder.map((key) => <span key={key} className={`tag ${tones[key].tile} ${tones[key].text}`}>{key}</span>)}
              <span className="chip">Next.js</span><span className="chip">ESP32</span><span className="chip">Flutter</span>
            </div>
            <h3 className="eyebrow mt-8 text-a-purple">Dotted connector</h3>
            <div className="mt-4 flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-t-lav font-mono text-xs font-bold text-a-purple">01</span>
              <span className="dotline flex-1 text-tang" />
              <span className="grid h-9 w-9 place-items-center rounded-full bg-t-mint font-mono text-xs font-bold text-a-green">02</span>
              <span className="dotline flex-1 text-grape-2" />
              <LogoMark />
            </div>
          </div>

          <div className="grid gap-4 md:gap-5">
            <div className="card-ol p-6 md:p-7">
              <h3 className="eyebrow text-a-purple">The highlight slab</h3>
              <p className="mt-4 font-display text-4xl font-black leading-[1.1]">One word gets <Slab>the slab</Slab></p>
              <p className="mt-3 text-[15px] text-ink2">Yellow on ink, tilted two degrees. Once per headline, never more.</p>
            </div>
            <div className="tile bg-grape p-6 text-cream md:p-7">
              <Wave className="right-0 top-0 w-40 text-grape-2/60" />
              <Waves className="inset-x-0 bottom-0 h-14 w-full text-grape-3" />
              <Sparkle className="absolute right-24 top-8 w-4 text-sun animate-twinkle" />
              <h3 className="eyebrow relative text-sun">The wave card</h3>
              <p className="relative mt-3 font-display text-2xl font-extrabold leading-tight">Grape, with a blob in the corner and waves along the bottom.</p>
              <p className="relative mt-2 text-[15px] text-cream/80">Reserved for the one thing on a page that matters most.</p>
            </div>
          </div>
        </div>
      </section>

      {/* jugnu */}
      <section className="pt-14 md:pt-20">
        <SectionHeader index="04" label="Jugnu" dots="text-sun-2" title={<>The <Slab animate>firefly</Slab></>}>
          Jugnu is Hindi for firefly. He is drawn entirely in SVG and animated with CSS, so he costs a few kilobytes and no images.
        </SectionHeader>
        <div className="reveal grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
          {moods.map((m, i) => {
            const t = tones[toneOrder[i]];
            return (
              <div key={m.name} className={`tile ${t.tile} flex flex-col items-center px-4 pb-5 pt-6 text-center`}>
                <Wave className={`right-0 top-0 w-24 ${t.blob}`} />
                <Jugnu mood={m.mood} wave={m.wave} track={m.name === "Watching"} className="h-32 w-auto md:h-40" title={`Jugnu the firefly, ${m.name.toLowerCase()}`} />
                <p className="mt-3 font-display text-lg font-extrabold">{m.name}</p>
                <p className="mt-1 text-[13px] leading-snug text-ink2">{m.where}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* motion */}
      <section className="pt-14 md:pt-20">
        <SectionHeader index="05" label="Motion" dots="text-tang" title={<>Moves with <Slab animate>a reason</Slab></>}>
          Motion points at what changed, then gets out of the way. With reduced motion turned on, all of it stops.
        </SectionHeader>
        <div className="reveal grid gap-4 md:grid-cols-3 md:gap-5">
          {motion.map((m, i) => {
            const t = tones[toneOrder[(i + 2) % toneOrder.length]];
            return (
              <div key={m.title} className={`tile lift ${t.tile} p-6 md:p-7`}>
                <Wave className={`right-0 top-0 w-24 ${t.blob}`} />
                <span className={`eyebrow inline-flex items-center gap-2 ${t.text}`}><m.icon className="h-3.5 w-3.5" /> {m.title}</span>
                <p className="mt-3 leading-relaxed">{m.text}</p>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
};

export default Design;
