import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#14110F", // near-black
        ivory: "#FBF6EC",
        parchment: "#F1E9D8",
        gold: {
          DEFAULT: "#B8862B",
          light: "#D8B168",
          dark: "#8C6318",
        },
      },
      fontFamily: {
        serif: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        widest2: "0.2em",
      },
      boxShadow: {
        gold: "0 0 0 1px rgba(184,134,43,0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
