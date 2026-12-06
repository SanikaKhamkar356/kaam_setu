/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f4f9',
          100: '#dce5f2',
          200: '#b9cbe5',
          300: '#8ba7d2',
          400: '#587dbb',
          500: '#355aa0',
          600: '#254383',
          700: '#1d3569',
          800: '#14274f',
          900: '#0b1b3a',
          950: '#071126',
        },
        brandOrange: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
        display: ['"Outfit"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 20px -2px rgba(11, 27, 58, 0.06), 0 2px 6px -1px rgba(11, 27, 58, 0.04)',
        'card-hover': '0 16px 32px -6px rgba(11, 27, 58, 0.14), 0 4px 12px -2px rgba(249, 115, 22, 0.08)',
        'orange-glow': '0 10px 24px -4px rgba(249, 115, 22, 0.35)',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.55s ease-out forwards',
        'float-slow': 'floatSlow 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
