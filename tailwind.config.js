/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fff7ed',
          100: '#fcebd7',
          200: '#f7d3ad',
          300: '#efbd7c',
          400: '#e8a85e',
          500: '#dc9548',
          600: '#bf7431',
          700: '#995323',
          800: '#793e1f',
          900: '#5e2e1b',
          950: '#391b12',
        },
        ink: {
          50: '#fff8fb',
          100: '#f7e8f0',
          200: '#e9cbd8',
          300: '#d4a9be',
          400: '#b87898',
          500: '#965570',
          600: '#753852',
          700: '#5a1f43',
          800: '#43102f',
          900: '#350923',
          950: '#260018',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"Jost"', 'sans-serif'],
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-in-right': {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.7s ease-out both',
        'fade-in': 'fade-in 0.5s ease-out both',
        'slide-in-right': 'slide-in-right 0.35s cubic-bezier(0.22, 1, 0.36, 1) both',
        marquee: 'marquee 30s linear infinite',
      },
    },
  },
  plugins: [],
};
