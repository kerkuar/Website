import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({
  site: 'https://andishehu.eu',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'never' },
  integrations: [sitemap()],
  vite: { build: { rollupOptions: { output: { assetFileNames: '_astro/s.[hash][extname]' } } } },
});
