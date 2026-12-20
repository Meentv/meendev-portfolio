/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#040A17',
          900: '#071021',
          800: '#0B1830',
          700: '#122444',
        },
        blue: {
          DEFAULT: '#2E5BFF',
          soft: '#8AA4FF',
          deep: '#1B3AC7',
        },
        cyan: {
          DEFAULT: '#3CE7F5',
          deep: '#00C2D6',
        },
        violet: '#5B2BFF',
        mist: '#93A4C4',
      },
      fontFamily: {
        sans: [
          '"Inter Tight"',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
        serif: ['"Instrument Serif"', 'Iowan Old Style', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      maxWidth: {
        page: '78rem',
      },
      keyframes: {
        'marquee-left': {
          from: { transform: 'translate3d(0, 0, 0)' },
          to: { transform: 'translate3d(-50%, 0, 0)' },
        },
        'marquee-right': {
          from: { transform: 'translate3d(-50%, 0, 0)' },
          to: { transform: 'translate3d(0, 0, 0)' },
        },
        'line-in': {
          from: { transform: 'scaleX(0)' },
          to: { transform: 'scaleX(1)' },
        },
      },
      animation: {
        'marquee-left': 'marquee-left 26s linear infinite',
        'marquee-right': 'marquee-right 34s linear infinite',
        'line-in': 'line-in 1.2s cubic-bezier(0.16, 1, 0.3, 1) both',
      },
    },
  },
  plugins: [],
};
