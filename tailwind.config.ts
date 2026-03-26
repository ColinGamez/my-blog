import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        hatena: {
          bg: "#ededeb",
          card: "#ffffff",
          border: "#d8d8d5",
          "border-light": "#e0e0dd",
          text: "#333333",
          muted: "#888888",
          link: "#4a7a9a",
          accent: "#6aaa4d",
          "accent-dark": "#558a3d",
          tag: "#5a7a5a",
          "tag-bg": "#f0f4ef",
          sidebar: "#f7f7f5",
          header: "#6aaa4d",
        },
      },
      fontFamily: {
        sans: [
          '"Hiragino Kaku Gothic ProN"',
          '"Hiragino Sans"',
          "Meiryo",
          '"Noto Sans JP"',
          "sans-serif",
        ],
      },
      fontSize: {
        "2xs": ["0.625rem", { lineHeight: "0.9rem" }],
        "xs": ["0.6875rem", { lineHeight: "1rem" }],
      },
      maxWidth: {
        blog: "900px",
      },
      borderRadius: {
        mii: "2px",
      },
      spacing: {
        "0.75": "3px",
        "1.25": "5px",
        "2.5": "10px",
        "3.5": "14px",
      },
    },
  },
  plugins: [],
};

export default config;
