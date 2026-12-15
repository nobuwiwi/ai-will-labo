// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://ai-will-labo.pages.dev',
  integrations: [sitemap()],
  markdown: {
    shikiConfig: { theme: 'vitesse-dark' },
  },
});
