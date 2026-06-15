/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        pearl: "#fbf7ee",
        cream: "#f4ead8",
        champagne: "#c6a36a",
        gold: "#b99156",
        espresso: "#241911",
        ink: "#12100d",
        mist: "#ede2d0",
      },
      fontFamily: {
        display: ["Cormorant Garamond", "Georgia", "serif"],
        sans: [
          "Inter",
          "Noto Sans SC",
          "PingFang SC",
          "Microsoft YaHei",
          "sans-serif",
        ],
      },
      boxShadow: {
        luxe: "0 18px 60px rgba(36, 25, 17, 0.10)",
        line: "0 1px 0 rgba(198, 163, 106, 0.20)",
      },
    },
  },
  plugins: [],
};
