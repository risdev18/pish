import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#070B18',
        cream: '#F5EFE6',
        rosegold: '#C89B8C',
        blush: '#F2D7D9',
        lavender: '#C9C3E6',
        candle: '#E8C587'
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'Georgia', 'serif'],
        sans: ['var(--font-plus-jakarta)', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};

export default config;
