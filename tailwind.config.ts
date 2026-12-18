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
          50: "#FDF2F5",
          100: "#FAE4EA",
          200: "#F4C5D3",
          300: "#E899B1",
          400: "#D56588",
          500: "#B83B63",
          600: "#8F2246",
          700: "#6E1635",
          800: "#4E0E25",
          900: "#2D0815",
          950: "#17040B",
        },
        gold: {
          100: "#FBF1E3",
          200: "#F4DFC1",
          300: "#EBC89A",
          400: "#E2B27C",
          500: "#CF965B",
          600: "#A8733D",
        },
        ivory: {
          50: "#FDFBF8",
          100: "#FAF5EE",
          200: "#EFE6DA",
          300: "#DFD1BF",
        },
        roseaccent: {
          DEFAULT: "#E97A9B",
          soft: "#F5B8CA",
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
