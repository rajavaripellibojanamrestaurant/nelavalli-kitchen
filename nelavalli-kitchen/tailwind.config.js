/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        leaf: {
          900: '#0c2e22',
          800: '#123c2b',
          700: '#1a4f38',
        },
        gold: {
          DEFAULT: '#c89a3c',
          light: '#e8c97a',
        },
        maroon: '#7c2230',
        cream: {
          DEFAULT: '#f6f0e2',
          dim: '#ece2c9',
        },
      },
      fontFamily: {
        display: ['Marcellus', 'serif'],
        script: ['"Cormorant Garamond"', 'serif'],
        sans: ['Manrope', 'sans-serif'],
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        flicker: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0.75 },
        },
      },
      animation: {
        floatSlow: 'floatSlow 6s ease-in-out infinite',
        flicker: 'flicker 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
