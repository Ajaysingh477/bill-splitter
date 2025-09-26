/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#C86B1B', // Deep Marigold - warm and friendly
        'primary-dark': '#A55A17',
        'primary-light': '#E8926A',
        background: '#FAF9F8', // Off-white background
        text: '#2D2D2D',
        'text-light': '#666666',
        border: '#E5E5E5',
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}