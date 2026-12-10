/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx}',
    './src/components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        // New brand tokens. "deep" is dark enough for text on cream (WCAG AA).
        brand: { DEFAULT: '#C4A24A', deep: '#8A6A1F', soft: '#F5EEDC' },
        ink: '#161412',
        cream: '#FAF8F3',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(22,20,18,.04), 0 10px 30px rgba(22,20,18,.07)',
        lift: '0 2px 4px rgba(22,20,18,.05), 0 18px 40px rgba(22,20,18,.12)',
      },
    },
  },
  plugins: [],
};
