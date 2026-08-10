/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'PingFang TC',
          'Noto Sans TC',
          'Microsoft JhengHei',
          'sans-serif',
        ],
        display: ['ui-serif', 'Songti TC', 'Noto Serif TC', 'PMingLiU', 'serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Consolas', 'Liberation Mono', 'monospace'],
      },
      colors: {
        accent: {
          50: '#fff6ef',
          100: '#ffe8d7',
          200: '#ffd0ae',
          300: '#ffad78',
          400: '#fa7f3d',
          500: '#e56220',
          600: '#cc4b13',
          700: '#a93710',
          800: '#872f13',
          900: '#6e2913',
          950: '#3b1207',
        },
      },
    },
  },
  plugins: [],
};
