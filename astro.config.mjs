import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwind from '@astrojs/tailwind';

const launchPaths = new Set(['/', '/services', '/about', '/apply', '/privacy']);

export default defineConfig({
  site: 'https://www.joeycatai.com',
  trailingSlash: 'never',
  integrations: [
    sitemap({
      filter(page) {
        const path = new URL(page).pathname.replace(/\/$/, '') || '/';
        return launchPaths.has(path);
      },
    }),
    tailwind({ applyBaseStyles: false }),
  ],
  output: 'static',
});
