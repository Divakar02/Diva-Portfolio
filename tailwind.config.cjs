/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', "Inter", "system-ui", "sans-serif"],
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        canvas: "var(--bg-canvas)",
        surface: "var(--bg-surface)",
        elevated: "var(--bg-elevated)",
        ink: "var(--text-primary)",
        "ink-secondary": "var(--text-secondary)",
        "ink-muted": "var(--text-muted)",
        line: "var(--border-subtle)",
        "line-strong": "var(--border-strong)",
        accent: {
          DEFAULT: "#7C5CFC",
          soft: "var(--accent-soft)",
          cyan: "#22D3EE",
        },
        // Keep legacy aliases safe if anything references them
        primary: "#060608",
        secondary: "#A1A1AA",
        tertiary: "#0E0E13",
        "black-100": "#121218",
        "black-200": "#09090D",
        "white-100": "#F5F5F7",
      },
      screens: {
        xs: "450px",
      },
      boxShadow: {
        glass: "0 18px 50px -24px rgba(0, 0, 0, 0.7)",
        "glow-violet": "0 0 40px -12px rgba(124, 92, 252, 0.45)",
        "glow-cyan": "0 0 40px -12px rgba(34, 211, 238, 0.35)",
      },
      backgroundImage: {
        "radial-spotlight":
          "radial-gradient(600px circle at var(--mx, 50%) var(--my, 50%), rgba(124, 92, 252, 0.12), transparent 45%)",
      },
      animation: {
        "pulse-slow": "pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "border-shimmer": "shimmer 3s linear infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
      },
    },
  },
  plugins: [],
};
