/** @type {import('tailwindcss').Config} */
export default {
  content: ['./app.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#FFF5EE',
          100: '#FFE6D5',
          200: '#FDC9A6',
          300: '#FCA56D',
          400: '#F97B35',
          500: '#F26522',
          600: '#DC4E0F',
          700: '#B83C0B',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        royal: ['"Cinzel"', 'Georgia', 'serif'],
        classic: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
      },
    },
  },
  plugins: [],
};
