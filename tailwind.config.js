/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "#0B0E14",
          nvidia: "#76B900",
          amd: "#ED1C24",
        }
      }
    },
  },
  plugins: [],
}