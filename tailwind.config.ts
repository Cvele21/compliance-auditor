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
          50: "#e8eaf0",
          100: "#c5c9d6",
          200: "#9ea5bb",
          300: "#7780a0",
          400: "#59648c",
          500: "#3c4978",
          600: "#354170",
          700: "#2b3665",
          800: "#0d1526",
          900: "#0a0f1e",
        },
        electric: {
          DEFAULT: "#0066ff",
          50: "#e6f0ff",
          100: "#b3d1ff",
          200: "#80b3ff",
          300: "#4d94ff",
          400: "#1a75ff",
          500: "#0066ff",
          600: "#0052cc",
          700: "#003d99",
          800: "#002966",
          900: "#001433",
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
        primary: {
          DEFAULT: "#0066ff",
          foreground: "#ffffff",
        },
        secondary: {
          DEFAULT: "#1a2340",
          foreground: "#94a3b8",
        },
        muted: {
          DEFAULT: "#1a2340",
          foreground: "#94a3b8",
        },
        accent: {
          DEFAULT: "#0066ff",
          foreground: "#ffffff",
        },
        destructive: {
          DEFAULT: "#ef4444",
          foreground: "#ffffff",
        },
        border: "#1e293b",
        input: "#1e293b",
        ring: "#0066ff",
        risk: {
          low: "#22c55e",
          medium: "#eab308",
          high: "#f97316",
          critical: "#ef4444",
        },
      },
      borderRadius: {
        lg: "8px",
        md: "6px",
        sm: "4px",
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
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(0, 102, 255, 0)" },
          "50%": { boxShadow: "0 0 20px 4px rgba(0, 102, 255, 0.3)" },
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
