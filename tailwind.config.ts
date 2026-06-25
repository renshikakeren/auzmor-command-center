import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: { "2xl": "1440px" },
    },
    extend: {
      fontFamily: {
        // Airbnb Cereal VF is the design-system display/text face; Inter (var(--font-sans))
        // is the documented open-source substitute and remains the rendered default.
        sans: [
          "'Airbnb Cereal VF'",
          "var(--font-sans)",
          "system-ui",
          "sans-serif",
        ],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
        display: [
          "'Airbnb Cereal VF'",
          "var(--font-sans)",
          "system-ui",
          "sans-serif",
        ],
      },
      colors: {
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
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        // Brand accent — Airbnb "Rausch" (#ff385c). The `emerald` token name is
        // retained so the ~160 existing `emerald-*` utilities adopt the single
        // brand voltage centrally without per-file edits.
        emerald: {
          50: "#fff1f3",
          100: "#ffd1da",
          200: "#ffc2cd",
          300: "#ff97a9",
          400: "#ff5c79",
          500: "#ff385c",
          600: "#e00b41",
          700: "#c10535",
          800: "#9f0a31",
          900: "#85102f",
          950: "#490514",
          glow: "rgb(255 56 92 / 0.18)",
        },
        electric: {
          DEFAULT: "#3b82f6",
          glow: "rgb(59 130 246 / 0.18)",
        },
      },
      borderRadius: {
        // Airbnb radius scale: buttons/inputs 8px, panels/cards 14px (var --radius).
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "8px",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255,255,255,0.04), 0 8px 32px -8px rgba(0,0,0,0.5)",
        "glow-emerald":
          "0 0 0 1px rgba(255,56,92,0.18), 0 8px 32px -8px rgba(255,56,92,0.25)",
        "glow-blue":
          "0 0 0 1px rgba(59,130,246,0.18), 0 8px 32px -8px rgba(59,130,246,0.25)",
        inset: "inset 0 1px 0 0 rgba(255,255,255,0.04)",
      },
      backgroundImage: {
        "grid-fade":
          "radial-gradient(ellipse at top, rgba(59,130,246,0.08), transparent 50%), radial-gradient(ellipse at bottom, rgba(255,56,92,0.05), transparent 50%)",
        shimmer:
          "linear-gradient(110deg, transparent 40%, rgba(255,255,255,0.06) 50%, transparent 60%)",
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
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.6" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-4px)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        shimmer: "shimmer 2.4s linear infinite",
        "pulse-soft": "pulse-soft 2.5s ease-in-out infinite",
        float: "float 3s ease-in-out infinite",
      },
    },
  },
  plugins: [animate],
};

export default config;
