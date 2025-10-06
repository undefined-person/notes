import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/shared/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/entities/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/widgets/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--color-background)",
        foreground: "var(--color-foreground)",
        neutral: {
          950: "var(--color-neutral-950)",
          900: "var(--color-neutral-900)",
          800: "var(--color-neutral-800)",
          700: "var(--color-neutral-700)",
          600: "var(--color-neutral-600)",
          500: "var(--color-neutral-500)",
          400: "var(--color-neutral-400)",
          300: "var(--color-neutral-300)",
          200: "var(--color-neutral-200)",
          100: "var(--color-neutral-100)",
          50: "var(--color-neutral-50)",
          0: "var(--color-neutral-0)",
        },
        blue: {
          700: "var(--color-blue-700)",
          500: "var(--color-blue-500)",
          50: "var(--color-blue-50)",
        },
        green: {
          500: "var(--color-green-500)",
          100: "var(--color-green-100)",
        },
        red: {
          500: "var(--color-red-500)",
          100: "var(--color-red-100)",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "sans-serif"],
        serif: ["var(--font-noto-serif)", "Georgia", "serif"],
        mono: ["var(--font-source-code-pro)", "Courier New", "monospace"],
      },
    },
  },
  plugins: [],
}

export default config
