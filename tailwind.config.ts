import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // Fonte Inter carregada via next/font em app/layout.tsx
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      // Paleta enxuta: branco, preto e tons de cinza — sem gradientes coloridos
      colors: {
        brand: {
          black: '#111111',
          gray: '#6b7280',
          light: '#f5f5f5',
        },
      },
    },
  },
  plugins: [],
};

export default config;
