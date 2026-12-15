// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // 公開時に自分のドメインへ変更してください
  site: 'https://ai-will-labo.example.com',
  integrations: [sitemap()],
  markdown: {
    shikiConfig: { theme: 'vitesse-dark' },
  },
});
