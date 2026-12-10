import type { Config } from "tailwindcss";

const token = (name: string) => `rgb(var(${name}) / <alpha-value>)`;

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: token("--bg"),
        surface: token("--surface"),
        raised: token("--raised"),
        ink: token("--ink"),
        muted: token("--muted"),
        line: token("--line"),
        accent: token("--accent"),
        "accent-strong": token("--accent-strong"),
        "accent-text": token("--accent-text"),
        "accent-ink": token("--accent-ink"),
        positive: token("--positive"),
        negative: token("--negative"),
        warning: token("--warning"),
        info: token("--info"),
        inverse: token("--inverse"),
        "on-inverse": token("--on-inverse"),
        scrim: token("--scrim"),
        "on-scrim": token("--on-scrim"),
        chart1: token("--chart-1"),
        chart2: token("--chart-2"),
        chart3: token("--chart-3"),
        chart4: token("--chart-4"),
        chart5: token("--chart-5"),
        chart6: token("--chart-6"),
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        display: [
          "var(--font-jakarta)",
          "Plus Jakarta Sans",
          "system-ui",
          "sans-serif",
        ],
      },
      fontSize: {
        "display-2xl": [
          "clamp(3.4rem, 8vw, 7rem)",
          { lineHeight: "0.95", letterSpacing: "-0.045em", fontWeight: "600" },
        ],
        "display-xl": [
          "clamp(2.9rem, 6vw, 5rem)",
          { lineHeight: "0.98", letterSpacing: "-0.04em", fontWeight: "600" },
        ],
        "display-lg": [
          "clamp(2.3rem, 4.4vw, 3.75rem)",
          { lineHeight: "1.02", letterSpacing: "-0.035em", fontWeight: "600" },
        ],
        "display-md": [
          "clamp(1.85rem, 3.2vw, 2.75rem)",
          { lineHeight: "1.06", letterSpacing: "-0.03em", fontWeight: "600" },
        ],
        "display-sm": [
          "clamp(1.5rem, 2.2vw, 2rem)",
          { lineHeight: "1.12", letterSpacing: "-0.02em", fontWeight: "600" },
        ],
        label: [
          "0.6875rem",
          { lineHeight: "1.2", letterSpacing: "0.14em", fontWeight: "600" },
        ],
      },
      borderRadius: {
        xs: "0.375rem",
        sm: "0.625rem",
        md: "0.875rem",
        lg: "1.25rem",
        xl: "1.75rem",
        "2xl": "2.25rem",
        pill: "999px",
      },
      boxShadow: {
        soft: "0 1px 2px rgb(0 0 0 / 0.04), 0 12px 32px -12px rgb(0 0 0 / 0.12)",
        lift: "0 2px 4px rgb(0 0 0 / 0.04), 0 28px 80px -28px rgb(0 0 0 / 0.35)",
        glow: "0 0 0 1px rgb(var(--accent) / 0.35), 0 16px 48px -16px rgb(var(--accent) / 0.4)",
        inset: "inset 0 1px 0 rgb(255 255 255 / 0.06)",
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
        30: "7.5rem",
      },
      maxWidth: {
        shell: "1240px",
        "shell-wide": "1440px",
        prose: "68ch",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.22, 1, 0.36, 1)",
        spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
        "pulse-dot": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.55", transform: "scale(0.82)" },
        },
        "draw-line": {
          "0%": { strokeDashoffset: "1" },
          "100%": { strokeDashoffset: "0" },
        },
      },
      animation: {
        marquee: "marquee 42s linear infinite",
        float: "float 7s ease-in-out infinite",
        shimmer: "shimmer 1.8s linear infinite",
        "pulse-dot": "pulse-dot 2.4s ease-in-out infinite",
        "draw-line": "draw-line 1.4s cubic-bezier(0.22, 1, 0.36, 1) forwards",
      },
    },
  },
  plugins: [],
};

export default config;
