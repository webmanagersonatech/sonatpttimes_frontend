// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./layouts/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#003a63",
          dark: "#002a49",
          light: "#0a5a94",
        },
        accent: {
          DEFAULT: "#bd0039",
          dark: "#9a002f",
        },
      },
      fontFamily: {
        sans: ["Lato", "sans-serif"],
        heading: ["Oswald", "sans-serif"],
        title: ["BaseNeue", "Lato", "sans-serif"],
      },
      animation: {
        "fade-in-up": "fadeInUp 0.3s ease-out",
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
