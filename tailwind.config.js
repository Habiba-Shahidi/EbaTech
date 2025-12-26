/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bs-blue': '#0066b3',
        'bs-orange': '#ff6600',
      },
    },
  },
  plugins: [],
}

