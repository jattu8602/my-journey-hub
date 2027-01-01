import type { Config } from "tailwindcss";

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
        display: ['Syne', 'sans-serif'],
        body: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
        wide: ['Unbounded', 'Syne', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
        jp: ['"Dela Gothic One"', 'sans-serif'],
      },
      colors: {
        ink: "hsl(var(--ink))",
        hot: "hsl(var(--hot))",
        // DEFAULT only, so Tailwind's own cyan/violet/amber scales (cyan-500, …) keep working.
        cyan: { DEFAULT: "hsl(var(--cyan))" },
        violet: { DEFAULT: "hsl(var(--violet))" },
        amber: { DEFAULT: "hsl(var(--amber))" },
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
        nav: {
          DEFAULT: "hsl(var(--nav-bg))",
          foreground: "hsl(var(--nav-foreground))",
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
        "slide-up": {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "typing": {
          "0%": { width: "0" },
          "100%": { width: "100%" },
        },
        "blink": {
          "0%, 100%": { borderColor: "transparent" },
          "50%": { borderColor: "hsl(var(--accent))" },
        },
        "marquee": { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        "spin-slow": { to: { transform: "rotate(360deg)" } },
        "float": { "0%, 100%": { transform: "translateY(0) rotate(-4deg)" }, "50%": { transform: "translateY(-10px) rotate(3deg)" } },
        "caret": { "0%, 49%": { opacity: "1" }, "50%, 100%": { opacity: "0" } },
        "ping-soft": { "0%": { transform: "scale(1)", opacity: "0.8" }, "100%": { transform: "scale(3)", opacity: "0" } },
        "rise": { from: { transform: "translateY(110%)" }, to: { transform: "translateY(0)" } },
        "tilewave": { "0%, 8%, 100%": { transform: "translateY(0)" }, "4%": { transform: "translateY(-5px)" } },
        "zzz": { "0%": { opacity: "0", transform: "translateY(6px)" }, "40%": { opacity: "1" }, "100%": { opacity: "0", transform: "translateY(-12px)" } },
        "pop": { "0%": { transform: "scale(0)", opacity: "0" }, "100%": { transform: "scale(1)", opacity: "1" } },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.8s ease-out forwards",
        "slide-up": "slide-up 0.6s ease-out forwards",
        "typing": "typing 3.5s steps(40, end)",
        "blink": "blink 0.75s step-end infinite",
        "marquee": "marquee 32s linear infinite",
        "spin-slow": "spin-slow 50s linear infinite",
        "float": "float 3.6s ease-in-out infinite",
        "caret": "caret 1s steps(1) infinite",
        "ping-soft": "ping-soft 1.8s ease-out infinite",
        "rise": "rise 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) both",
        "pop": "pop 0.25s cubic-bezier(0.2, 1.4, 0.4, 1) both",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
