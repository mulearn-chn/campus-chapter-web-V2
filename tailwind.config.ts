import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0a0a0b",
        pearl: "#f5f2ed",
        gold: "#c9a55c",
        "gold-soft": "#e6d3a3",
        ember: "#ff6a3d",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        word: ["var(--font-word)", "sans-serif"],
        sans: ["var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "grid-fade": "radial-gradient(circle at center, rgba(201,165,92,0.18), transparent 55%)",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(201,165,92,0.25), 0 20px 60px rgba(0,0,0,0.45)",
      },
    },
  },
  plugins: [],
};
export default config;
