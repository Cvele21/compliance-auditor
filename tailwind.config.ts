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
        // Veridat Dark Navy Design System
        background: "#0a0f1e",
        foreground: "#f8fafc",
        primary: {
          DEFAULT: "#0066ff",
          foreground: "#ffffff",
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
        secondary: {
          DEFAULT: "#1e2d4a",
          foreground: "#f8fafc",
        },
        card: {
          DEFAULT: "#0d1526",
          foreground: "#f8fafc",
        },
        popover: {
          DEFAULT: "#0d1526",
          foreground: "#f8fafc",
        },
        muted: {
          DEFAULT: "#131e33",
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
        border: "rgba(255,255,255,0.08)",
        input: "#1e2d4a",
        ring: "#0066ff",
        // CMMC compliance status colors
        compliance: {
          green: "#4ade80",
          yellow: "#fbbf24",
          red: "#f87171",
          gray: "#94a3b8",
          greenBg: "rgba(34, 197, 94, 0.15)",
          yellowBg: "rgba(234, 179, 8, 0.15)",
          redBg: "rgba(239, 68, 68, 0.15)",
          grayBg: "rgba(148, 163, 184, 0.15)",
        },
        veridat: {
          navy: "#0a0f1e",
          card: "#0d1526",
          blue: "#0066ff",
          border: "rgba(255,255,255,0.08)",
          text: "#f8fafc",
          muted: "#94a3b8",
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
        "fade-in": {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-blue": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(0, 102, 255, 0.4)" },
          "50%": { boxShadow: "0 0 0 8px rgba(0, 102, 255, 0)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.3s ease-out",
        "pulse-blue": "pulse-blue 2s infinite",
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(ellipse at center, #0d1f44 0%, #0a0f1e 100%)",
        "gradient-blue": "linear-gradient(135deg, #0066ff 0%, #0044cc 100%)",
        "gradient-hero": "linear-gradient(180deg, #0d1526 0%, #0a0f1e 100%)",
        "grid-pattern": "linear-gradient(rgba(0,102,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,102,255,0.03) 1px, transparent 1px)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}

export default config
