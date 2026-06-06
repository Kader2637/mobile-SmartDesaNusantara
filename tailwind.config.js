/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#16A34A",
        secondary: "#22C55E",
        accent: "#F59E0B",
        bgLight: "#F8FAFC",
        textDark: "#0F172A",
      },
    },
  },
  plugins: [],
}
