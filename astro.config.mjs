// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { site } from './src/data/site';
import { securityHeaders } from './src/lib/headers';

export default defineConfig({
  site: site.url,
  trailingSlash: 'never',
  build: {
    format: 'file', // /kontakt.html served as /kontakt, no trailing-slash duplicates
    inlineStylesheets: 'never', // keeps the CSP strict (no inline styles)
  },
  vite: {
    plugins: [tailwindcss()],
    build: { assetsInlineLimit: 0 }, // no inline scripts → strict CSP works
  },
  integrations: [
    sitemap({ filter: (page) => !page.includes('/danke') }),
    securityHeaders(),
  ],
});
