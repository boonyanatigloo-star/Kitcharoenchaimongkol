/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        prompt: ['Prompt', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#1e3a5f',
          600: '#172e4a',
          700: '#0f2035',
          800: '#0a1628',
          900: '#060d18',
        },
        gold: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#d4a843',
          500: '#b8860b',
          600: '#996f09',
          700: '#7a5907',
          800: '#5c4205',
          900: '#3d2c03',
        },
      },
    },
  },
  plugins: [],
}
