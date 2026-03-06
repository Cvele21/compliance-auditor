import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0a0f1e",
          light: "#0d1526",
          medium: "#111b2e",
          border: "#1e293b",
        },
        electric: {
          DEFAULT: "#0066ff",
          dark: "#0052cc",
          light: "#3385ff",
          glow: "rgba(0, 102, 255, 0.15)",
        },
        primary: {
          DEFAULT: "#0066ff",
          foreground: "#ffffff",
        },
        secondary: {
          DEFAULT: "#0d1526",
          foreground: "#e2e8f0",
        },
        accent: {
          DEFAULT: "#0066ff",
          foreground: "#ffffff",
        },
        background: "#0a0f1e",
        foreground: "#ffffff",
        card: {
          DEFAULT: "#0d1526",
          foreground: "#ffffff",
        },
        popover: {
          DEFAULT: "#0d1526",
          foreground: "#ffffff",
        },
        muted: {
          DEFAULT: "#111b2e",
          foreground: "#94a3b8",
        },
        destructive: {
          DEFAULT: "#ef4444",
          foreground: "#ffffff",
        },
        border: "#1e293b",
        input: "#1e293b",
        ring: "#0066ff",
        score: {
          red: "#ef4444",
          yellow: "#eab308",
          green: "#22c55e",
        },
      },
      borderRadius: {
        lg: "8px",
        md: "6px",
        sm: "4px",
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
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
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(0, 102, 255, 0.4)" },
          "50%": { boxShadow: "0 0 20px 5px rgba(0, 102, 255, 0.2)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}

export default config
