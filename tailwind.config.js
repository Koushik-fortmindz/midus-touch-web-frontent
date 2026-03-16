/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          green: '#1a3626',     // Dark green
          gold: '#cba135',      // Gold/yellow
          goldHover: '#b58f2f', // Darker gold for hover
          beige: '#faf8f5',     // Light section bg
          darkText: '#101828',
          grayText: '#475467'
        }
      }
    },
  },
  plugins: [],
}
