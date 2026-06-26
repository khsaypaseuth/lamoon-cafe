import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand palette
        brand: {
          // Primary — dark brown
          50: '#f6f1ea',
          100: '#e7dccd',
          200: '#cdb89a',
          300: '#b2946a',
          400: '#977448',
          500: '#7c5c34',
          600: '#634726',
          700: '#493219', // primary
          800: '#3a2814',
          900: '#2a1d0f',
        },
        cream: {
          DEFAULT: '#FBF7F0', // secondary — light cream white
          50: '#FFFDF9',
          100: '#FBF7F0',
          200: '#F4ECDE',
          300: '#EADFCB',
        },
        gold: {
          DEFAULT: '#C9A86A', // accent — soft gold
          light: '#DBC094',
          dark: '#A8884C',
        },
      },
      fontFamily: {
        serif: ['var(--font-display)', 'Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['var(--font-body)', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(73, 50, 25, 0.18)',
        card: '0 8px 30px -10px rgba(73, 50, 25, 0.15)',
      },
      backgroundImage: {
        'gold-line':
          'linear-gradient(90deg, transparent, #C9A86A 50%, transparent)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease-out both',
      },
    },
  },
  plugins: [],
};

export default config;
