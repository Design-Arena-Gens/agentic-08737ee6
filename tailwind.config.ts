import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./public/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#4C6EF5",
          foreground: "#EFF4FF",
          dark: "#364fc7",
        },
        accent: {
          DEFAULT: "#F76707",
          foreground: "#FFF4E6",
          dark: "#D9480F",
        },
      },
      backgroundImage: {
        "grid-radial":
          "radial-gradient(circle at center, rgba(76,110,245,0.18), transparent 60%)",
        "beam":
          "linear-gradient(135deg, rgba(76,110,245,0.7), rgba(233,249,255,0))",
      },
      boxShadow: {
        glow: "0 20px 60px rgba(76, 110, 245, 0.2)",
      },
    },
  },
  plugins: [],
};

export default config;
