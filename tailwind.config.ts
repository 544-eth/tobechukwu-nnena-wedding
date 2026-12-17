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
        wine: {
          50: "#FDF2F4",
          100: "#FCE7EB",
          200: "#F7CFD8",
          300: "#EBA3B4",
          400: "#D66B85",
          500: "#B83B5E",
          600: "#8F2241",
          700: "#721832",
          800: "#5C1227",
          900: "#4A0E20",
          950: "#320714",
        },
        ivory: {
          50: "#FDFCFA",
          100: "#FAF7F2",
          200: "#F3EDE4",
          300: "#E7DDD0",
        },
        blush: {
          DEFAULT: "#C9A19E",
          light: "#DFC3BF",
          dark: "#A97D79",
        },
      },
      fontFamily: {
        editorial: ["var(--font-bodoni)", "Georgia", "serif"],
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        script: ["var(--font-pinyon)", "cursive"],
        sans: ["var(--font-montserrat)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
