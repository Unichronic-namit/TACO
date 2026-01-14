/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sidebar: {
          bg: '#F7F6F3',
          hover: '#EEEDE9',
          active: '#E6E4DF',
          text: '#37352F',
          'text-secondary': '#787774',
        }
      }
    },
  },
  plugins: [],
}
