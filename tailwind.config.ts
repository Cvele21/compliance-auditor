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
        background: "#0a0f1e",
        foreground: "#f1f5f9",
        card: {
          DEFAULT: "#0d1526",
          foreground: "#f1f5f9",
        },
        popover: {
          DEFAULT: "#0d1526",
          foreground: "#f1f5f9",
        },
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
          DEFAULT: "#1e2d4d",
          foreground: "#94a3b8",
        },
        muted: {
          DEFAULT: "#0f1829",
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
        input: "#1e2d4d",
        ring: "#0066ff",
        navy: {
          900: "#0a0f1e",
          800: "#0d1526",
          700: "#0f1829",
          600: "#132040",
          500: "#1e2d4d",
          400: "#2a3d66",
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
          from: { opacity: "0", transform: "translateY(8px)" },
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
        "pulse-blue": "pulse-blue 2s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}

export default config
