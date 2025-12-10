/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
      colors: {
        'primary': {
          50: '#fff1f1',
          100: '#ffe1e1',
          200: '#ffc7c7',
          300: '#ffa0a0',
          400: '#ff6a6a',
          500: '#ff3838',
          600: '#ff1111',
          700: '#e70000',
          800: '#bf0404',
          900: '#9d0a0a',
          950: '#560000',
        },
        'secondary': {
          50: '#fcffe7',
          100: '#f6ffc1',
          200: '#eeff86',
          300: '#e5ff41',
          400: '#deff0d',
          500: '#c5e500',
          600: '#9fb500',
          700: '#788a00',
          800: '#616e05',
          900: '#525c0a',
          950: '#2b3300',
        },
      },
      animation: {
        'bounce-slow': 'bounce 2s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'fade-in': 'fade-in 1s ease-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'fade-in': {
          'from': { opacity: '0', transform: 'translateY(20px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};