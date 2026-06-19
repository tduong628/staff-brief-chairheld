import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF7F2',
        cream: '#F5EFE7',
        terracotta: '#E8714A',
        blush: '#F2C4AD',
        espresso: '#2D1F18',
        taupe: '#9B7D70',
        warmBorder: '#E5D8CF',
        surface: '#F0E8DF',
      },
      fontFamily: {
        sans: ['Satoshi', 'system-ui', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      fontSize: {
        '10xl': ['10rem', { lineHeight: '0.9' }],
        '9xl': ['8rem', { lineHeight: '0.9' }],
      },
    },
  },
  plugins: [],
} satisfies Config
