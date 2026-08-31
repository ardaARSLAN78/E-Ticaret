import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "var(--brand-50, #f0fdf4)",
          100: "var(--brand-100, #dcfce7)",
          200: "var(--brand-200, #bbf7d0)",
          300: "var(--brand-300, #86efac)",
          400: "var(--brand-400, #4ade80)",
          500: "var(--brand-500, #22c55e)",
          600: "var(--brand-600, #16a34a)",
          700: "var(--brand-700, #15803d)",
          800: "var(--brand-800, #166534)",
          900: "var(--brand-900, #14532d)",
          950: "var(--brand-950, #052e16)",
          primary: "var(--brand-primary, #1e4b3e)",
          accent: "var(--brand-accent, #2a6955)"
        },
        admin: {
          bg: "#0B131E",
          sidebar: "#070E18",
          card: "#121E2E",
          cardHover: "#18283D",
          border: "#1E3048",
          active: "#10B981"
        }
      },
      fontFamily: {
        sans: ["var(--font-sans)", "'Inter'", "system-ui", "-apple-system", "sans-serif"],
        heading: ["var(--font-heading)", "var(--font-sans)", "'Inter'", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
