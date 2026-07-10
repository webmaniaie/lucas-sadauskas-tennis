import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./config/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        deep: "rgb(var(--color-bg-deep-rgb) / <alpha-value>)",
        paper: "rgb(var(--color-bg-light-rgb) / <alpha-value>)",
        accent: "rgb(var(--color-accent-rgb) / <alpha-value>)",
        "accent-strong": "rgb(var(--color-accent-strong-rgb) / <alpha-value>)",
        clay: "rgb(var(--color-accent-secondary-rgb) / <alpha-value>)",
        ink: "rgb(var(--color-ink-rgb) / <alpha-value>)",
        chalk: "rgb(var(--color-chalk-rgb) / <alpha-value>)",
        "on-deep": "rgb(var(--color-on-deep-rgb) / <alpha-value>)",
        "on-accent": "rgb(var(--color-on-accent-rgb) / <alpha-value>)"
      },
      fontFamily: {
        display: ["var(--font-display)", "Impact", "sans-serif"],
        body: ["var(--font-body)", "Inter", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 42px rgb(var(--color-accent-rgb) / 0.28)"
      }
    }
  },
  plugins: []
};

export default config;
