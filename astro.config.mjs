import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE_URL } from './src/lib/site.ts';
import { thinSymbolIds } from './src/lib/data.ts';

const thin = thinSymbolIds();

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !thin.has(page.match(/\/lights\/([^/]+)\/$/)?.[1] ?? '') })],
});
