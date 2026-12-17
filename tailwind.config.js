/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        magnetbg: "#07090D",
        magnetsec: "#10141B",
        magnetcard: "#151A22",
        magnetblue: "#287BFF",
        magnetsky: "#48B8FF",
        magnetgray: "#A4ADBA",
        magnetborder: "#252D39",
      },
      fontFamily: {
        heading: ["'Space Grotesk'", "'Sora'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
      },
    },
  },
  plugins: [],
};