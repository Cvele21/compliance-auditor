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
          100: "#c5c9d9",
          200: "#9fa5bf",
          300: "#7980a5",
          400: "#5c6491",
          500: "#3f487e",
          600: "#374176",
          700: "#2d386b",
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
          DEFAULT: "#1a2332",
          foreground: "#94a3b8",
        },
        muted: {
          DEFAULT: "#1a2332",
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
        success: "#22c55e",
        warning: "#eab308",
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
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(0, 102, 255, 0.4)" },
          "50%": { boxShadow: "0 0 20px 4px rgba(0, 102, 255, 0.2)" },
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
