import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        bebas: ['Bebas Neue', 'sans-serif'],
        syncopate: ['Syncopate', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        blue: {
          DEFAULT: '#3B82F6',
          electric: '#3B82F6',
        },
        amber: {
          DEFAULT: '#F59E0B',
          warm: '#F59E0B',
        },
      },
      animation: {
        'ticker': 'ticker 20s linear infinite',
      },
      keyframes: {
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
