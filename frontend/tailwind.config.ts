import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          900: '#050a16',
          700: '#0a1b3a',
          500: '#1451ff'
        }
      }
    }
  },
  plugins: []
};

export default config;
