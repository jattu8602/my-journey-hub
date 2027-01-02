import type { Config } from "tailwindcss";

const v = (name: string) => `hsl(var(--${name}) / <alpha-value>)`;

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        display: ['Gabarito', 'Figtree', 'system-ui', 'sans-serif'],
        body: ['Figtree', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        // Outlawed surfaces: a cream panel floating on lavender.
        paper: v("paper"),
        paper2: v("paper2"),
        lav: v("lav"),
        lav2: v("lav2"),
        line: v("line"),
        ink: v("ink"),
        ink2: v("ink2"),
        ink3: v("ink3"),
        slab: v("slab"),
        pill: { DEFAULT: v("pill"), fg: v("on-pill") },
        // Tinted tiles and the text colour that reads on each of them (and on paper).
        t: { lav: v("t-lav"), yellow: v("t-yellow"), mint: v("t-mint"), peach: v("t-peach"), blue: v("t-blue") },
        a: { purple: v("a-purple"), amber: v("a-amber"), green: v("a-green"), orange: v("a-orange"), blue: v("a-blue"), red: v("a-red") },
        // Brand colours that stay the same in both themes.
        grape: { DEFAULT: "#5a2f8f", 2: "#7b4fc4", 3: "#4a2478" },
        sun: { DEFAULT: "#ffc53d", 2: "#f2ad1c" },
        tang: "#f47b2f",
        mint: { DEFAULT: "#bfe3d0", 2: "#9fd2b9" },
        leaf: "#2fa36b",
        night: "#1b1626",
        cream: "#fdfbf6",

        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        tile: "1.625rem",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "spin-slow": { to: { transform: "rotate(360deg)" } },
        "caret": { "0%, 49%": { opacity: "1" }, "50%, 100%": { opacity: "0" } },
        "ping-soft": { "0%": { transform: "scale(1)", opacity: "0.8" }, "100%": { transform: "scale(3)", opacity: "0" } },
        "zzz": { "0%": { opacity: "0", transform: "translateY(6px)" }, "40%": { opacity: "1" }, "100%": { opacity: "0", transform: "translateY(-14px)" } },
        "pop": { "0%": { transform: "scale(0)", opacity: "0" }, "100%": { transform: "scale(1)", opacity: "1" } },
        "twinkle": { "0%, 100%": { transform: "scale(0.6) rotate(0deg)", opacity: "0.35" }, "50%": { transform: "scale(1) rotate(45deg)", opacity: "1" } },
        "bob": { "0%, 100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-6px)" } },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.5s ease-out forwards",
        "spin-slow": "spin-slow 28s linear infinite",
        "caret": "caret 1s steps(1) infinite",
        "ping-soft": "ping-soft 1.8s ease-out infinite",
        "pop": "pop 0.35s cubic-bezier(0.2, 0.9, 0.3, 1.4) both",
        "twinkle": "twinkle 3.2s ease-in-out infinite",
        "bob": "bob 3.6s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
