// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE_URL } from './src/config.ts';

// The site address comes from SITE_URL in src/config.ts (the single source).
// It drives the sitemap, canonical URLs and Open Graph links.
export default defineConfig({
  site: SITE_URL,
  output: 'static',
  integrations: [
    sitemap({
      // Cart and checkout are private shopping steps, not pages to list on Google.
      filter: (page) => !/\/(cart|checkout)\/?$/.test(page),
    }),
  ],
});
