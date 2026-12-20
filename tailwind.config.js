/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#05080F',
          900: '#080D19',
          800: '#0C1424',
          700: '#121C30',
        },
        accent: {
          DEFAULT: '#3B7BFF',
          soft: '#7EA6FF',
        },
        violet: '#6D28D9',
        cyan: '#16D9E3',
        mist: '#8FA0BC',
      },
      fontFamily: {
        sans: [
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
      },
      maxWidth: {
        page: '76rem',
      },
    },
  },
  plugins: [],
};
