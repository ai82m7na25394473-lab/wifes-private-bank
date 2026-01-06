/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        'bank-blue': '#002060',
        'bank-gold': '#C5A059',
      },
    },
  },
  plugins: [],
}
