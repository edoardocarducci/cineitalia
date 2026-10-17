/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cinema: {
          bg: '#f5f2eb',
          card: '#faf8f3',
          border: '#d5d0c5',
          amber: '#b5372c',
          red: '#b5372c',
          gold: '#b5372c',
        },
      },
      fontFamily: {
        sans: ['DM Sans', 'Helvetica Neue', 'Arial', 'sans-serif'],
        display: ['Barlow Condensed', 'Arial Narrow', 'Impact', 'sans-serif'],
      },
    },
  },
  plugins: [],
};