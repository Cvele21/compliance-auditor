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
        // U.S. Coast Guard Blue Theme - CMMC Compliant
        primary: {
          DEFAULT: "#003087",  // Coast Guard Blue
          foreground: "#ffffff",
          50: "#e6f0ff",
          100: "#b3d1ff",
          200: "#80b3ff",
          300: "#4d94ff",
          400: "#1a75ff",
          500: "#0056e6",
          600: "#0044b3",
          700: "#003087",  // Coast Guard Blue
          800: "#002366",
          900: "#001744",
        },
        secondary: {
          DEFAULT: "#0056b3",  // Lighter Coast Guard Blue
          foreground: "#ffffff",
        },
        accent: {
          DEFAULT: "#c8102e",  // Coast Guard Red for accents
          foreground: "#ffffff",
        },
        background: "#f8fafc",
        foreground: "#0f172a",
        card: {
          DEFAULT: "#ffffff",
          foreground: "#0f172a",
        },
        popover: {
          DEFAULT: "#ffffff",
          foreground: "#0f172a",
        },
        muted: {
          DEFAULT: "#f1f5f9",
          foreground: "#64748b",
        },
        destructive: {
          DEFAULT: "#c8102e",  // Coast Guard Red
          foreground: "#ffffff",
        },
        border: "#e2e8f0",
        input: "#e2e8f0",
        ring: "#003087",  // Coast Guard Blue
        // Risk level colors - NIST compliant visual indicators
        risk: {
          low: "#22c55e",      // Green - Compliant
          medium: "#eab308",   // Yellow - Attention needed
          high: "#f97316",     // Orange - High priority
          critical: "#c8102e", // Red - Critical/Immediate action
        },
        // Additional Coast Guard colors
        coastguard: {
          blue: "#003087",
          red: "#c8102e",
          gold: "#ffc72c",
          white: "#ffffff",
        },
      },
      borderRadius: {
        lg: "0.5rem",
        md: "calc(0.5rem - 2px)",
        sm: "calc(0.5rem - 4px)",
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
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}

export default config
