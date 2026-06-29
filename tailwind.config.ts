import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        syne: ["var(--font-syne)", "sans-serif"],
        dm: ["var(--font-dm-sans)", "sans-serif"],
      },
      colors: {
        accent: {
          DEFAULT: "#1A4FBB",
          dark: "#4F7FE8",
          soft: "#E8EEF9",
          "soft-dark": "#0E1A36",
        },
        cyan: {
          brand: "#0B7B99",
          "brand-dark": "#2AADD4",
          soft: "#E0F4F9",
          "soft-dark": "#071A22",
        },
        gold: {
          brand: "#B8860B",
          "brand-dark": "#E0A820",
          soft: "#FDF6E3",
          "soft-dark": "#1A1408",
        },
      },
    },
  },
  plugins: [],
};

export default config;
