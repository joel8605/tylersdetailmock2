import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./lib/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-oswald)", "Oswald", "Impact", "Arial Narrow", "sans-serif"]
      },
      colors: {
        ink: "#070b14",
        panel: "#101827",
        line: "#243247",
        electric: "#2f7cff"
      },
      boxShadow: {
        glow: "0 0 44px rgba(47, 124, 255, 0.22)"
      }
    }
  },
  plugins: []
};

export default config;
