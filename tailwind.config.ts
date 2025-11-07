import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        orange: {
          500: "#F26533",
          600: "#E05A2D",
        },
        neutral: {
          25: "#FAFAFA",
          100: "#F0F0F0",
          200: "#E0E0E0",
          300: "#CCCCCC",
          500: "#808080",
          600: "#666666",
          800: "#333333",
          900: "#1A1A1A",
        },
        green: {
          50: "#F0FDF4",
          100: "#DCFCE7",
          200: "#BBF7D0",
          600: "#16A34A",
        },
        "white-neutral": "#FEFEFE",
      },
      fontSize: {
        "2.5xl": "1.75rem",
        "3.5xl": "2rem",
      },
      borderRadius: {
        xl: "0.75rem",
      },
      fontFamily: {
        tobias: ["var(--font-tobias)", "serif"],
        mediumbold: ["var(--font-mediumbold)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;

