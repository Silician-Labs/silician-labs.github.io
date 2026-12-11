// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://silician-labs.github.io',
  // English is the default language (no URL prefix); Spanish lives under /es/.
  // Keep in sync with src/i18n/index.ts.
  i18n: {
    defaultLocale: 'en',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    react(),
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: { es: 'es-UY', en: 'en' },
      },
    }),
  ],
});
