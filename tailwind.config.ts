import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        blush: "#f7d8dc",
        ivory: "#fffaf2",
        champagne: "#ead8b8",
        rosegold: "#b97866",
        porcelain: "#fffdf9",
        ink: "#2b2220",
        sable: "#7d625c",
      },
      fontFamily: {
        serif: ["Georgia", "Cambria", "Times New Roman", "serif"],
        sans: ["Inter", "Segoe UI", "Arial", "sans-serif"],
      },
      boxShadow: {
        luxe: "0 26px 70px rgba(118, 74, 69, 0.16)",
        glow: "0 18px 50px rgba(185, 120, 102, 0.2)",
      },
    },
  },
  plugins: [],
};

export default config;
