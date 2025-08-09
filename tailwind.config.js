/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark-red': '#8B0000',
        'beige': '#F5F5DC',
        'gold': '#D4AF37',
        'dark-beige': '#e0dacf', // A slightly darker beige for contrast
      },
      fontFamily: {
        sans: ['Tajawal', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
