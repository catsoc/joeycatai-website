import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';

export default defineConfig({
  site: 'https://www.joeycatai.com',
  trailingSlash: 'never',
  compressHTML: true,
  integrations: [
    sitemap({
      filter(page) {
        const path = new URL(page).pathname.replace(/\/$/, '') || '/';
        return path === '/' || path === '/services' || path === '/about' || path === '/apply' || path === '/privacy' || path === '/resources' || path.startsWith('/resources/');
      },
    }),
  ],
  vite: {
    css: {
      postcss: { plugins: [tailwindcss(), autoprefixer()] },
    },
  },
  output: 'static',
});
