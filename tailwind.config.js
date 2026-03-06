/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#6C25FF",
        "primary-light": "#9c6cff",
        "primary-gradient-start": "#B781FF",
        "primary-gradient-end": "#6C25FF"
      }
    },
  },
  plugins: [],
}
