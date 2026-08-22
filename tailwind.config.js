/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        agri: {
          50: '#f2f9f3',
          100: '#e1f2e5',
          200: '#c5e4cd',
          300: '#99d0a7',
          400: '#66b47c',
          500: '#3f9758',
          600: '#2f7a44',
          700: '#276138',
          800: '#234d2f',
          900: '#1e4028',
          950: '#0c2214',
        },
        earth: {
          50: '#fbf7f3',
          100: '#f5ede3',
          200: '#ebd9c5',
          300: '#dcbe9f',
          400: '#ca9d74',
          500: '#bf8354',
          600: '#b06f47',
          700: '#92583b',
          800: '#774734',
          900: '#613b2d',
          950: '#351d16',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
